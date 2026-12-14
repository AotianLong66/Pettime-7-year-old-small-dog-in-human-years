import { calculatePet, formatAge, formatRange } from '../public/assets/models.mjs';
import { pets, sources } from '../public/assets/pet-data.mjs';
import { escapeHtml as h } from '../public/assets/view.mjs';

const ageAt = (petKey, age, variantKey) => calculatePet({ petKey, age, variantKey, mode: 'age' });
const lifespanOf = (petKey, variantKey) => {
  const pet = pets[petKey];
  const range = pet.variants[variantKey || pet.defaultVariant].range;
  return range ? formatRange(range) : 'Range unavailable';
};

const birdDetails = {
  budgie: { title: 'Budgerigar (budgie or parakeet)', note: 'This range is for the budgerigar. Other birds called parakeets can have different typical lifespans.' },
  cockatiel: { title: 'Cockatiel', note: 'VCA reports typical ages and also lists exceptional cases that exceed the range.' },
  congo: { title: 'Congo African grey', note: 'Select the Congo type when you know your bird is a Congo African grey. VCA publishes a separate range for Timneh greys.' },
  timneh: { title: 'Timneh African grey', note: 'Select the Timneh type to use its own reference range. Both African grey entries describe birds in captivity.' },
};

export function directAnswer(mode, petKey) {
  if (mode === 'age') {
    if (petKey === 'dog') {
      const sizes = Object.entries(pets.dog.variants).filter(([, variant]) => variant.chart);
      const estimates = sizes.map(([size, variant], index) => `${ageAt('dog', 84, size).humanAge}${index === 0 ? ' human years' : ''} for a ${variant.label.toLowerCase()} dog`);
      return `At age 7, the AKC chart gives about ${estimates.slice(0, -1).join(', ')}, and ${estimates.at(-1)}.`;
    }
    if (petKey === 'cat') {
      return `A 6-month-old kitten compares to about ${ageAt('cat', 6).humanAge} human years. A 2-year-old cat compares to about ${ageAt('cat', 24).humanAge}.`;
    }
    return '';
  }
  if (petKey === 'cat') return `PetMD gives ${lifespanOf('cat')} for pet cats overall and ${lifespanOf('cat', 'indoor')} as a common range for indoor cats.`;
  if (petKey === 'dog') return `The AKC lists ${lifespanOf('dog', 'small')} for small dogs and ${lifespanOf('dog', 'giant')} for giant dogs. See the table for all size groups and selected breeds.`;
  if (petKey === 'bird') return `VCA gives ${lifespanOf('bird', 'budgie')} for budgies and ${lifespanOf('bird', 'cockatiel')} for cockatiels. Congo and Timneh African greys each have their own range.`;
  if (petKey === 'hamster') return `PetMD gives ${lifespanOf('hamster')} as a typical pet hamster lifespan. The published range varies by type.`;
  if (petKey === 'rabbit') return `RSPCA gives ${lifespanOf('rabbit')} as a typical lifespan for a domestic rabbit.`;
  if (petKey === 'guinea-pig') return `The MSD Veterinary Manual gives ${lifespanOf('guinea-pig')} as a reference lifespan for pet guinea pigs.`;
  return '';
}

function table(caption, columns, rows) {
  return `<div class="table-scroll" role="region" aria-label="${h(caption)}" tabindex="0">
    <table class="reference-table">
      <caption>${h(caption)}</caption>
      <thead><tr>${columns.map((label) => `<th scope="col">${h(label)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(({ label, values, href }) => `<tr><th scope="row">${href ? `<a href="${h(href)}">${h(label)}</a>` : h(label)}</th>${values.map((value) => `<td>${h(value)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
  </div>`;
}

function sourceLine(keys) {
  return `<p class="reference-sources">Sources ${keys.map((key) => `<a href="${h(sources[key].url)}">${h(sources[key].name)}</a>`).join(' · ')}</p>`;
}

function ageRows(petKey, ages, variants, field) {
  return ages.map((age) => ({
    label: formatAge(age),
    values: variants.map((variant) => ageAt(petKey, age, variant)[field] ?? 'Data insufficient'),
  }));
}

function ageReference(petKey) {
  if (petKey === 'dog') {
    const variants = Object.entries(pets.dog.variants).filter(([, variant]) => variant.chart);
    const ages = pets.dog.variants[pets.dog.defaultVariant].chart.map((_, index) => (index + 1) * 12);
    return table('Approximate human years by adult dog size', ['Dog age', ...variants.map(([, v]) => v.label)],
      ageRows('dog', ages, variants.map(([key]) => key), 'humanAge'))
      + '<p class="reference-note">The AKC size cutoffs are 20, 50 and 100 lb (approximately 9, 23 and 45 kg).</p>'
      + sourceLine(['dogAge']);
  }
  if (petKey === 'cat') {
    return table('Selected cat age and life stage milestones', ['Cat age', 'Approx. human years', 'Life stage'],
      [3, 6, 12, 24, 60, 84, 120, 132, 180, 240, 300].map((age) => {
        const { humanAge, stage } = ageAt('cat', age);
        return { label: formatAge(age), values: [humanAge, stage] };
      })) + sourceLine(['catAge']);
  }
  const examples = {
    rabbit: { ages: [3, 8, 12, 72, 96], variants: [undefined], columns: ['Life stage'] },
    hamster: { ages: [1, 6, 12, 18, 24], variants: ['syrian', 'winterwhite'], columns: ['Syrian / Golden', 'Winter White dwarf'] },
    'guinea-pig': { ages: [3, 6, 24, 60, 84], variants: [undefined], columns: ['Life stage'] },
    bird: { ages: [6, 36, 72, 144, 540], variants: ['budgie', 'cockatiel', 'congo', 'timneh'], columns: ['Budgerigar', 'Cockatiel', 'Congo African grey', 'Timneh African grey'] },
  };
  const { ages, variants, columns } = examples[petKey] || { ages: [6, 12, 24], variants: [undefined], columns: ['Life stage'] };
  return table(`Example ${pets[petKey].name.toLowerCase()} life stages`, ['Pet age', ...columns], ageRows(petKey, ages, variants, 'stage'))
    + sourceLine(pets[petKey].ageSources);
}

function lifespanReference(petKey) {
  const pet = pets[petKey];
  const hasNotes = Object.values(pet.variants).some((variant) => variant.rangeNote);
  const rows = Object.entries(pet.variants).map(([key, variant]) => ({
    label: variant.option || variant.label,
    values: hasNotes ? [lifespanOf(petKey, key), variant.rangeNote || '—'] : [lifespanOf(petKey, key)],
    href: petKey === 'bird' && birdDetails[key] ? `#${key}-lifespan` : '',
  }));
  const columns = ['Pet group', 'Reference lifespan'];
  if (hasNotes) columns.push('Notes');
  const sourceKeys = pet.lifespanSources.filter((key) => key !== 'dogStage' && key !== 'catAge');
  const notes = petKey === 'dog'
    ? '<p class="reference-note">The adult weight cutoffs are approximately 9, 23 and 45 kg. Breed rows are separate published ranges.</p>'
    : '';
  const typeDetails = petKey === 'bird' ? `<div class="bird-references">
    ${Object.entries(birdDetails).map(([key, { title, note }]) => `<section class="bird-reference" aria-labelledby="${key}-lifespan">
      <h3 id="${key}-lifespan">${h(title)} lifespan</h3>
      <p><strong>${h(lifespanOf('bird', key))}.</strong> ${h(note)}</p>
    </section>`).join('')}
  </div>` : '';
  return table(`${pet.name} lifespan ranges by group`, columns, rows) + notes + sourceLine(sourceKeys) + typeDetails;
}

function hubReference(mode, toolPath) {
  const rows = Object.entries(pets).map(([key, pet]) => {
    const comparison = ageAt(key, 0).hasComparison ? 'Approximate human years and life stages' : 'Life stage by age';
    const groupedRanges = key === 'dog'
      ? `Small dogs ${lifespanOf('dog', 'small')} · Giant dogs ${lifespanOf('dog', 'giant')}`
      : key === 'bird'
        ? `Budgerigars ${lifespanOf('bird', 'budgie')} · Cockatiels ${lifespanOf('bird', 'cockatiel')}`
        : lifespanOf(key);
    return { label: pet.name, href: toolPath(mode, key), values: [mode === 'age' ? comparison : groupedRanges] };
  });
  return mode === 'age'
    ? table('Age results available by pet', ['Pet', 'Result type'], rows)
    : table('Example lifespan ranges by pet', ['Pet', 'Published examples'], rows) + '<p class="reference-note">Open the pet’s calculator for the full list of supported groups and the sources for each range.</p>';
}

export function quickReference(mode, petKey, toolPath) {
  const name = pets[petKey]?.name || 'Pet';
  const heading = mode === 'age' ? `${name} age chart` : `${name} lifespan reference`;
  const content = !petKey ? hubReference(mode, toolPath)
    : mode === 'age' ? ageReference(petKey) : lifespanReference(petKey);
  return `<section class="quick-reference wrap" id="quick-reference" aria-labelledby="reference-title">
    <h2 id="reference-title">${heading}</h2>
    ${content}
  </section>`;
}
