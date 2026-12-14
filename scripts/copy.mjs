export const hubCopy = {
  age: {
    title: 'Pet Age Calculator for Dogs, Cats & Other Pets',
    lead: 'Compare a dog or cat’s age to human years, or find the life stage of a rabbit, hamster, guinea pig, or bird.',
    context: 'What pet age can tell you',
    paragraphs: [
      'The first year of a pet’s life often brings more developmental change than later years. Our dog and cat comparisons use published age charts with milestones for those early changes.',
      'For small mammals and birds, a life stage is the more useful comparison. Development, maturity and aging vary too widely to assign a meaningful number in human years.',
    ],
    faq: [
      ['Do all pets age at the same rate?', 'No. Species mature at different rates. Adult dog size and specific bird type can also change how an age should be interpreted.'],
      ['Can I enter an age under one year?', 'Yes. Enter zero or leave the years blank, then enter the age in months. A six-month-old pet can be entered as 0 years and 6 months.'],
      ['What if I don’t know my pet’s exact birthday?', 'Use your best estimate in years and months. If age matters for care, your veterinarian can help interpret clues such as teeth, body condition and medical history.'],
    ],
  },
  lifespan: {
    title: 'Pet Lifespan Calculator by Species and Type',
    lead: 'Explore published pet lifespan ranges and see how your pet’s current age compares with those ranges.',
    context: 'How to read a lifespan reference',
    paragraphs: [
      'A reference range describes a typical lifespan reported by a source for a pet group. The remaining range shows the time between the age entered and the published bounds, with the lower end floored at zero.',
      'The calculation uses simple subtraction. A conditional survival estimate would require data on animals that already reached your pet’s age. When an age meets or exceeds the upper reference, the tool leaves the remaining range unestimated.',
    ],
    faq: [
      ['Can this tell me exactly how long my pet will live?', 'No. The ranges describe pet groups. Individual lifespan varies with genetics, health, living conditions and care.'],
      ['What does a zero lower bound mean?', 'Your pet has already reached the lower end of the published typical range. The remaining upper figure is the distance to the high reference age.'],
      ['Why might a type have no estimate?', 'Some sources give only a single typical age, or there may be no reliable species-specific range for the type selected. The calculator shows that gap.'],
    ],
  },
};

export const petCopy = {
  dog: {
    age: {
      title: 'Dog Age Calculator | Dog Years to Human Years',
      lead: 'Find your dog’s approximate age in human years using their age and adult size.',
      context: 'Why adult size matters',
      paragraphs: [
        'The American Kennel Club’s chart groups dogs by adult weight. Small, medium and large dogs share some early comparison points, then diverge as they age. Giant dogs have their own track.',
        'A dog in the first year is still developing quickly. The chart begins at age one, so the calculator uses a life stage for younger puppies. It also stops human-year comparisons beyond the last published chart age.',
      ],
      faq: [
        ['Which size should I use for a puppy?', 'Use their expected adult weight. For a mixed-breed puppy, a veterinarian can help estimate the adult size category.'],
        ['How old is a seven-year-old dog in human years?', 'The AKC chart gives approximately 44 for a small dog, 47 for a medium dog, 50 for a large dog and 56 for a giant dog.'],
        ['When is a dog considered senior?', 'AAHA places the senior phase in the final quarter of estimated lifespan. The calculator uses the selected size range as a rough guide.'],
      ],
    },
    lifespan: {
      title: 'Dog Lifespan Calculator by Size and Breed',
      lead: 'Compare published dog lifespans by adult size or choose a breed with a published range.',
      context: 'Dog lifespan by size and breed',
      paragraphs: [
        'Small dogs tend to have longer lifespans than giant dogs. The size options use the American Kennel Club’s small, medium, large and giant ranges. Several breed-specific options are available where the same source publishes a range.',
        'Use the size option for a mixed-breed dog or a breed outside the list. Size covers a broad group, so health history and genetics can still make a meaningful difference to an individual dog.',
      ],
      faq: [
        ['What dog breeds can I select?', 'You can choose Chihuahua, Australian Shepherd or Great Dane, in addition to the four size groups.'],
        ['Does a healthy large dog have to fall within the large-dog range?', 'No. The published ages are typical references, and some dogs live beyond them.'],
        ['Do I use current weight for an overweight dog?', 'Choose the adult size category associated with your dog’s usual healthy size. A veterinarian can help interpret an ambiguous category.'],
      ],
    },
  },
  cat: {
    age: {
      title: 'Cat Age Calculator | Cat Years to Human Years',
      lead: 'Convert your cat’s age to approximate human years and find their current feline life stage.',
      context: 'How cats age from kitten to senior',
      paragraphs: [
        'A six-month-old kitten is already far along in development. International Cat Care compares that age to around ten human years. By age two, the comparison reaches about 24 human years.',
        'The growth in comparable human years slows after age two. The chart adds roughly four human years for each cat year through age 25 and describes six distinct stages, from kitten to super senior.',
      ],
      faq: [
        ['How old is a ten-year-old cat in human years?', 'International Cat Care’s chart gives about 56 human years. A ten-year-old cat is in the mature adult stage on that chart.'],
        ['When does a cat become super senior?', 'The International Cat Care chart places cats aged 15 years and older in the super senior stage.'],
        ['Does indoor life change the conversion?', 'This age chart uses chronological age. Indoor living can affect longevity, which you can explore separately with the lifespan calculator.'],
      ],
    },
    lifespan: {
      title: 'Cat Lifespan Calculator | How Long Do Cats Live?',
      lead: 'See general and indoor cat lifespan ranges and compare them with your cat’s age.',
      context: 'General and indoor cat lifespan ranges',
      paragraphs: [
        'PetMD describes 13–17 years as a general cat lifespan and 15–20 years as a common indoor range. Every cat’s history is different, so the general range is the useful default for mixed or uncertain living conditions.',
        'Living environment is only one longevity factor. Breed, genetics, preventive care and exposure to hazards also affect health across a cat’s life.',
      ],
      faq: [
        ['Which option fits a cat that goes outside?', 'Use the general pet cat option if the cat has regular outdoor access or if you are unsure how to classify their living environment.'],
        ['Can cats live past age 20?', 'Yes. PetMD reports that some cats reach age 20 or older. The indoor reference range describes common ages.'],
        ['What stage is a 12-year-old cat?', 'International Cat Care groups ages 11 through 14 as senior. The super senior stage starts at 15.'],
      ],
    },
  },
  rabbit: {
    age: {
      title: 'Rabbit Age Calculator and Life Stage Chart',
      lead: 'Find your rabbit’s life stage, from early growth through the transition into senior years.',
      context: 'Rabbit growth and senior transitions',
      paragraphs: [
        'Young rabbits develop quickly. RSPCA places full maturity around seven to nine months and notes that the timing of sexual maturity varies by breed and size.',
        'Senior changes can start anywhere from roughly five to eight years. During that band, the calculator shows a transition stage to reflect the variation.',
      ],
      faq: [
        ['Is an eight-month-old rabbit an adult?', 'Eight months falls within the RSPCA’s approximate full-maturity window. Individual development depends on factors including size and sex.'],
        ['Why does the tool show a senior transition?', 'The published senior marker spans several years. This band reflects gradual changes that happen at different ages.'],
        ['Can I convert rabbit years to human years?', 'The tool gives developmental stages. It has insufficient evidence for a reliable numerical rabbit-to-human comparison.'],
      ],
    },
    lifespan: {
      title: 'Rabbit Lifespan Calculator | How Long Do Rabbits Live?',
      lead: 'Compare your domestic rabbit’s age with the RSPCA’s typical lifespan range.',
      context: 'How long do domestic rabbits live?',
      paragraphs: [
        'RSPCA reports that pet rabbits typically live eight to twelve years with appropriate care and companionship. They can live longer than twelve years.',
        'This range is for pet rabbits as a group. Available evidence here supports a general reference, while breed, body size and health can affect longevity.',
      ],
      faq: [
        ['What is the typical lifespan range for a pet rabbit?', 'RSPCA gives eight to twelve years as a typical range for domestic pet rabbits.'],
        ['How much of that range is left at age nine?', 'The lower bound has already been reached. The upper reference age of 12 is three years away.'],
        ['Can I use this for a wild rabbit?', 'The range describes domestic pet rabbits. Wild animals face different living conditions and risks.'],
      ],
    },
  },
  hamster: {
    age: {
      title: 'Hamster Age Calculator and Life Stage Chart',
      lead: 'Enter your hamster’s age in months or years and find an approximate life stage for its type.',
      context: 'Why hamster ages are often measured in months',
      paragraphs: [
        'Hamsters have relatively short lifespans, so a difference of a few months can matter. PetMD describes hamsters as elderly from around 18 months in its general guidance.',
        'That senior marker has limited value for types with a much shorter reported lifespan. The Winter White choice shows early life or adult before the published typical age of one year. The stage is unestimated from that age onward.',
      ],
      faq: [
        ['How do I enter an 18-month-old hamster?', 'Enter one year and six months. Both fields accept whole numbers.'],
        ['Is a two-year-old hamster senior?', 'PetMD’s general guidance calls hamsters elderly from around 18 months. The exact timing varies across types and individuals.'],
        ['Are hamster ages shown in human years?', 'Results show life stages. Published evidence is insufficient for a defensible numerical human-year conversion.'],
      ],
    },
    lifespan: {
      title: 'Hamster Lifespan Calculator by Type',
      lead: 'Compare reported lifespan ranges for Syrian, dwarf, Roborovski and Chinese hamsters.',
      context: 'Hamster type changes the reference range',
      paragraphs: [
        'PetMD gives two to three years for Syrian and Roborovski hamsters, one to three years for unspecified dwarfs, and 18 months to three years for Chinese hamsters.',
        'Winter White dwarfs have a typical age of about 12 months in the same source. A single value does not define a range, so the calculator displays the published observation and leaves the range unavailable.',
      ],
      faq: [
        ['Which option should I use for an unidentified dwarf?', 'Choose Dwarf · type unknown. Use Type unknown if you do not know whether your hamster is a dwarf.'],
        ['Are Syrian and Golden hamsters the same option?', 'Yes. Golden hamster is a common name for the Syrian hamster.'],
        ['Why do I get a lifespan in years and months?', 'Some source bounds fall between whole years. For example, the lower bound for a Chinese hamster is 18 months, shown as 1 year 6 months.'],
      ],
    },
  },
  'guinea-pig': {
    age: {
      title: 'Guinea Pig Age Calculator and Life Stage Chart',
      lead: 'Find your guinea pig’s approximate life stage from an age in years and months.',
      context: 'Interpreting guinea pig life stages',
      paragraphs: [
        'Guinea pigs develop relatively quickly. The calculator groups early life, adulthood and older adulthood using broad age bands around the MSD Veterinary Manual’s published lifespan.',
        'The age bands are editorial approximations. Guinea pigs at the same age can differ in activity, weight and health, particularly in later life.',
      ],
      faq: [
        ['What stage is a six-year-old guinea pig?', 'The calculator shows older adult, which starts at five years in this broad classification.'],
        ['Does coat variety affect the life stage?', 'The tool uses one domestic guinea pig model. The lifespan source does not publish separate age bands for coat varieties.'],
        ['Can guinea pig age be converted to a human age?', 'There is insufficient evidence for a numerical comparison. The result gives your guinea pig’s age and a broad life stage.'],
      ],
    },
    lifespan: {
      title: 'Guinea Pig Lifespan Calculator and Reference Range',
      lead: 'Compare your guinea pig’s current age with the veterinary reference of five to eight years.',
      context: 'Where the guinea pig range comes from',
      paragraphs: [
        'The MSD Veterinary Manual lists five to eight years as a typical lifespan for pet guinea pigs. The tool applies that range to the age you enter.',
        'The published range is for the domestic species. Individual genetics, diet and health history can substantially affect longevity.',
      ],
      faq: [
        ['What if my guinea pig is already eight years old?', 'The result shows that your pet has reached the upper reference age. A remaining range cannot be inferred from that published value.'],
        ['Can I select a guinea pig breed?', 'The current model uses a single domestic guinea pig range because the source does not provide separate ranges for coat varieties.'],
        ['How do I enter a guinea pig that is five and a half years old?', 'Enter five years and six months. The calculator keeps months in the reference comparison.'],
      ],
    },
  },
  bird: {
    age: {
      title: 'Pet Bird Age Calculator by Species',
      lead: 'Find a life stage for a budgerigar, cockatiel, Congo African grey or Timneh African grey.',
      context: 'A bird’s age means different things by species',
      paragraphs: [
        'Birds have some of the biggest lifespan differences among common pets. A six-year-old budgerigar is near the lower end of its typical lifespan range, while a six-year-old African grey is still a young adult by comparison.',
        'The stage labels are broad age categories informed by species longevity. They can help put an age in context, with room for substantial variation across individual birds.',
      ],
      faq: [
        ['Is a parakeet the same as a budgerigar?', 'The option refers to the budgerigar, often called a parakeet in North America. Other parakeet species need their own reference.'],
        ['Why are African greys listed separately?', 'VCA reports different typical lifespans for Congo and Timneh African grey parrots, so each uses its own older-adult threshold.'],
        ['Can I enter a bird whose species I do not know?', 'Yes. Choose Other / type unknown to display the age. The life stage requires a supported species.'],
      ],
    },
    lifespan: {
      title: 'Bird Lifespan Calculator by Species',
      lead: 'Explore separate veterinary lifespan ranges for budgies, cockatiels and two African grey parrot types.',
      context: 'Bird lifespan references by species',
      paragraphs: [
        'VCA gives a typical six to ten years for budgerigars and ten to fourteen for cockatiels. These species can exceed their common ranges.',
        'The same source gives 45–55 years for Congo African greys and 40–50 for Timneh African greys. Select the closest confirmed type to use the relevant range.',
      ],
      faq: [
        ['How long does a budgerigar usually live?', 'VCA reports an average range of six to ten years, with some budgerigars reported to live up to age 18.'],
        ['Should I choose an African grey option for a different parrot?', 'Choose Other / type unknown for an unlisted species. Different parrots can have very different typical lifespans.'],
        ['Does a reference range include the oldest bird ever recorded?', 'It covers typical published ages. VCA may list exceptional ages separately from its usual ranges.'],
      ],
    },
  },
};
