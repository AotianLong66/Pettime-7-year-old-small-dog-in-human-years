export const sources = {
  dogAge: { name: 'American Kennel Club · Dog age chart', url: 'https://www.akc.org/expert-advice/health/how-to-calculate-dog-years-to-human-years/' },
  dogStage: { name: 'AAHA · Canine life stage guidelines', url: 'https://www.aaha.org/resources/life-stage-canine-2019/canine-life-stage-definitions/' },
  dogLifespan: { name: 'American Kennel Club · How long do dogs live?', url: 'https://www.akc.org/expert-advice/health/how-long-do-dogs-live/' },
  catAge: { name: 'International Cat Care · Cat age and life stage chart', url: 'https://www.icatcare.org/advice/how-to-tell-your-cats-age-in-human-years' },
  catLifespan: { name: 'PetMD · How long do cats live?', url: 'https://www.petmd.com/cat/care/how-long-do-cats-live' },
  rabbit: { name: 'RSPCA · Rabbit lifespan and development', url: 'https://www.rspca.org.uk/adviceandwelfare/pets/rabbits' },
  hamster: { name: 'PetMD · Hamster lifespan by type', url: 'https://www.petmd.com/exotic/general-health/how-long-do-hamsters-live' },
  guinea: { name: 'MSD Veterinary Manual · Guinea pig characteristics', url: 'https://www.msdvetmanual.com/all-other-pets/guinea-pigs/description-and-physical-characteristics-of-guinea-pigs' },
  budgie: { name: 'VCA Animal Hospitals · Budgerigars', url: 'https://vcahospitals.com/know-your-pet/budgies---general' },
  cockatiel: { name: 'VCA Animal Hospitals · Cockatiels', url: 'https://vcahospitals.com/know-your-pet/cockatiels---general' },
  grey: { name: 'VCA Animal Hospitals · African grey parrots', url: 'https://vcahospitals.com/know-your-pet/african-grey-parrots---general' },
};

const years = (low, high) => [low * 12, high * 12];

export const pets = {
  dog: {
    name: 'Dog', plural: 'Dogs', selectLabel: 'Adult size', lifespanLabel: 'Size or breed', defaultVariant: 'small',
    variants: {
      small: { label: 'Small', option: 'Small · ≤20 lb', range: years(10, 15), chart: [15, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76, 80] },
      medium: { label: 'Medium', option: 'Medium · 21–50 lb', range: years(10, 13), chart: [15, 24, 28, 32, 36, 42, 47, 51, 56, 60, 65, 69, 74, 78, 83, 87] },
      large: { label: 'Large', option: 'Large · 51–100 lb', range: years(10, 12), chart: [15, 24, 28, 32, 36, 45, 50, 55, 61, 66, 72, 77, 82, 88, 93, 99] },
      giant: { label: 'Giant', option: 'Giant · >100 lb', range: years(8, 10), chart: [12, 22, 31, 38, 45, 49, 56, 64, 71, 79, 86, 93, 100, 107, 114, 121] },
      chihuahua: { label: 'Chihuahua', size: 'small', range: years(15, 17) },
      'australian-shepherd': { label: 'Australian Shepherd', size: 'medium', range: years(12, 15) },
      'great-dane': { label: 'Great Dane', size: 'giant', range: years(8, 10) },
    },
    ageSources: ['dogAge', 'dogStage'], lifespanSources: ['dogLifespan', 'dogStage'],
    ageMethod: 'Size-specific values come from the American Kennel Club’s 1–16 year chart. The adult weight thresholds are approximately 9, 23 and 45 kg. The calculator rounds interpolated values between chart ages. Life stages use AAHA’s framework with approximate cutoffs based on size and reference lifespan.',
    lifeMethod: 'The American Kennel Club provides the published size and breed ranges. AAHA describes the senior stage as the latter quarter of expected life. We use three quarters of the selected range midpoint as a rough stage threshold.',
  },
  cat: {
    name: 'Cat', plural: 'Cats', lifespanLabel: 'Living environment', defaultVariant: 'general',
    variants: {
      general: { label: 'General pet cat', range: years(13, 17) },
      indoor: { label: 'Indoor cat', range: years(15, 20) },
    },
    ageSources: ['catAge'], lifespanSources: ['catLifespan', 'catAge'],
    ageMethod: 'International Cat Care’s comparison chart uses specific kitten milestones and roughly four comparable human years per cat year after age two. We interpolate between milestones and limit results to the chart’s age coverage.',
    lifeMethod: 'PetMD supplies general pet cat and indoor cat reference ranges. Life stages follow International Cat Care, including separate senior and super senior stages.',
  },
  rabbit: {
    name: 'Rabbit', plural: 'Rabbits', defaultVariant: 'general',
    variants: { general: { label: 'Domestic rabbit', range: years(8, 12) } },
    ageSources: ['rabbit'], lifespanSources: ['rabbit'],
    ageMethod: 'RSPCA places full maturity around seven to nine months and the onset of senior life between five and eight years. The tool shows these as transition bands.',
    lifeMethod: 'The RSPCA gives eight to twelve years as a typical pet rabbit lifespan. Breed, living conditions and health can affect where an individual falls.',
  },
  hamster: {
    name: 'Hamster', plural: 'Hamsters', selectLabel: 'Hamster type', defaultVariant: 'general',
    variants: {
      general: { label: 'Type unknown', range: years(2, 3) },
      syrian: { label: 'Syrian / Golden', range: years(2, 3) },
      dwarf: { label: 'Dwarf · type unknown', range: years(1, 3) },
      roborovski: { label: 'Roborovski dwarf', range: years(2, 3) },
      chinese: { label: 'Chinese', range: years(1.5, 3) },
      winterwhite: { label: 'Winter White dwarf', range: null, rangeNote: 'The source gives a typical age of about 12 months. It provides too little information to show a range.' },
    },
    ageSources: ['hamster'], lifespanSources: ['hamster'],
    ageMethod: 'The tool treats the first three months as an approximate early-life period and uses PetMD’s general senior marker of 18 months. The tool leaves the stage unestimated for Winter White dwarfs at and beyond their published typical age of 12 months.',
    lifeMethod: 'PetMD publishes ranges by hamster type. Chinese hamsters have an 18-month lower reference bound. The Winter White entry provides a single typical age, so the calculator omits the range.',
  },
  'guinea-pig': {
    name: 'Guinea Pig', plural: 'Guinea pigs', defaultVariant: 'general',
    variants: { general: { label: 'Domestic guinea pig', range: years(5, 8) } },
    ageSources: ['guinea'], lifespanSources: ['guinea'],
    ageMethod: 'The tool groups the first six months as early life and uses age five as an approximate older-adult marker. These are broad editorial groupings anchored to the published lifespan.',
    lifeMethod: 'The MSD Veterinary Manual gives a five-to-eight-year lifespan reference for pet guinea pigs. This tool uses that general range across coat varieties.',
  },
  bird: {
    name: 'Bird', plural: 'Birds', selectLabel: 'Bird type', defaultVariant: 'budgie',
    variants: {
      budgie: { label: 'Budgerigar / Parakeet', range: years(6, 10), juvenile: 12, older: 72 },
      cockatiel: { label: 'Cockatiel', range: years(10, 14), juvenile: 12, older: 120 },
      congo: { label: 'Congo African grey', range: years(45, 55), juvenile: 60, older: 540 },
      timneh: { label: 'Timneh African grey', range: years(40, 50), juvenile: 60, older: 480 },
      other: { label: 'Other / type unknown', range: null, rangeNote: 'A species-specific reference is needed to estimate this bird’s lifespan.' },
    },
    ageSources: ['budgie', 'cockatiel', 'grey'], lifespanSources: ['budgie', 'cockatiel', 'grey'],
    ageMethod: 'Bird stages are broad editorial categories by species. “Older adult” starts at the lower end of each VCA lifespan range. A budgerigar and an African grey can therefore be at very different stages at the same age.',
    lifeMethod: 'VCA publishes separate life spans for budgerigars, cockatiels, Congo African greys and Timneh African greys. The tool requires a supported type to calculate a reference range.',
  },
};
