import { pets } from './pet-data.mjs';

export const MAX_YEARS = 150;

export function parseAge(yearsInput, monthsInput) {
  const yearsText = String(yearsInput).trim();
  const monthsText = String(monthsInput).trim();
  if (!yearsText && !monthsText) throw new Error('Enter an age in years, months, or both.');
  if ((yearsText && !/^\d+$/.test(yearsText)) || (monthsText && !/^\d+$/.test(monthsText))) {
    throw new Error('Use whole, non-negative numbers for years and months.');
  }
  const years = Number(yearsText);
  const months = Number(monthsText);
  if (months > 11) throw new Error('Enter months from 0 to 11. For 12 months, enter 1 year.');
  if (years * 12 + months > MAX_YEARS * 12) throw new Error('Enter an age of 150 years or less.');
  return years * 12 + months;
}

function interpolate(value, points) {
  const upper = points.findIndex(([age]) => age >= value);
  if (upper < 0 || value < points[0][0]) return null;
  if (upper === 0) return points[0][1];
  const [startAge, startValue] = points[upper - 1];
  const [endAge, endValue] = points[upper];
  return Math.round(startValue + (endValue - startValue) * (value - startAge) / (endAge - startAge));
}

const catChart = [
  [0, 0], [1, 1], [2, 2], [3, 4], [4, 6], [5, 8], [6, 10], [7, 12],
  [12, 15], [18, 21], [24, 24],
  ...Array.from({ length: 23 }, (_, index) => [(index + 3) * 12, 28 + index * 4]),
];

const stageAt = (age, bands) => bands.find(([end]) => age < end)[1];

const stageModels = {
  dog(age, variant, variantKey) {
    const size = variant.size || variantKey;
    const puppyEnd = size === 'large' || size === 'giant' ? 18 : 12;
    const seniorStart = ((variant.range[0] + variant.range[1]) / 2) * 0.75;
    return stageAt(age, [[puppyEnd, 'Puppy'], [48, 'Young adult'], [seniorStart, 'Mature adult'], [Infinity, 'Senior']]);
  },
  cat: (age) => stageAt(age, [[7, 'Kitten'], [36, 'Junior'], [84, 'Adult'], [132, 'Mature adult'], [180, 'Senior'], [Infinity, 'Super senior']]),
  rabbit: (age) => stageAt(age, [[7, 'Young rabbit'], [10, 'Reaching maturity'], [60, 'Adult'], [96, 'Senior transition'], [Infinity, 'Senior']]),
  hamster(age, variant, variantKey) {
    if (variantKey === 'winterwhite' && age >= 12) return null;
    return stageAt(age, [[3, 'Early life'], [18, 'Adult'], [Infinity, 'Senior']]);
  },
  'guinea-pig': (age) => stageAt(age, [[6, 'Early life'], [60, 'Adult'], [Infinity, 'Older adult']]),
  bird(age, variant) {
    if (!variant.range) return null;
    return stageAt(age, [[variant.juvenile, 'Early life'], [variant.older, 'Adult'], [Infinity, 'Older adult']]);
  },
};

const humanModels = {
  dog(age, variant) {
    return interpolate(age, variant.chart.map((humanAge, index) => [(index + 1) * 12, humanAge]));
  },
  cat: (age) => interpolate(age, catChart),
};

export function calculatePet({ petKey, variantKey, age, mode }) {
  if (mode !== 'age' && mode !== 'lifespan') throw new Error('Choose a calculator mode.');
  const pet = pets[petKey];
  if (!pet || !Object.hasOwn(pets, petKey)) throw new Error('Choose a supported pet.');
  const selection = variantKey || pet.defaultVariant;
  if (!Object.hasOwn(pet.variants, selection)) throw new Error('Choose a supported size or type.');
  const variant = pet.variants[selection];
  const ageVariant = variant.size ? pet.variants[variant.size] : variant;
  if (!Number.isInteger(age) || age < 0 || age > MAX_YEARS * 12) throw new Error('Enter a supported age.');
  const stage = stageModels[petKey](age, variant, selection);
  const humanAge = mode === 'age' && humanModels[petKey] ? humanModels[petKey](age, ageVariant) : null;
  const result = { petKey, petName: pet.name, variant: variant.label, age, stage, humanAge };
  if (mode === 'age') return { ...result, hasComparison: Object.hasOwn(humanModels, petKey), method: pet.ageMethod };

  const reference = variant.range;
  const beyondReference = reference ? age >= reference[1] : false;
  const remaining = reference && !beyondReference ? [Math.max(0, reference[0] - age), reference[1] - age] : null;
  return { ...result, reference, remaining, beyondReference, note: variant.rangeNote, method: pet.lifeMethod };
}

export function formatAge(months) {
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  const parts = [];
  if (years) parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
  if (remainder || !years) parts.push(`${remainder} ${remainder === 1 ? 'month' : 'months'}`);
  return parts.join(' ');
}

export function formatRange([low, high]) {
  if (low % 12 === 0 && high % 12 === 0) return `${low / 12}–${high / 12} years`;
  if (high < 12) return `${low}–${high} months`;
  return `${formatAge(low)} – ${formatAge(high)}`;
}
