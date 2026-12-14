import assert from 'node:assert/strict';
import test from 'node:test';
import { calculatePet, formatAge, formatRange, parseAge } from '../public/assets/models.mjs';
import { pets } from '../public/assets/pet-data.mjs';

test('empty, illegal, and out-of-bounds ages are rejected', () => {
  for (const age of [['', ''], ['1.5', ''], ['-1', '0'], ['1e2', '0'], ['1', '12'], ['150', '1'], ['151', '0']]) {
    assert.throws(() => parseAge(...age));
  }
  assert.equal(parseAge('0', '0'), 0);
  assert.equal(parseAge('', '8'), 8);
  assert.equal(parseAge('5', ''), 60);
  assert.equal(parseAge('2', '11'), 35);
  assert.equal(parseAge('150', ''), 1800);
});

test('durations and ranges preserve months', () => {
  assert.equal(formatAge(0), '0 months');
  assert.equal(formatAge(13), '1 year 1 month');
  assert.equal(formatRange([18, 36]), '1 year 6 months – 3 years');
  assert.equal(formatRange([0, 11]), '0–11 months');
  assert.equal(formatRange([0, 36]), '0–3 years');
});

test('AKC sizes differ, interpolation preserves months, and chart bounds are respected', () => {
  const dog = (age, variantKey) => calculatePet({ petKey: 'dog', variantKey, age, mode: 'age' });
  assert.deepEqual(['small', 'medium', 'large', 'giant'].map((size) => dog(84, size).humanAge), [44, 47, 50, 56]);
  assert.equal(dog(90, 'small').humanAge, 46);
  assert.equal(dog(11, 'small').stage, 'Puppy');
  assert.equal(dog(11, 'small').humanAge, null);
  assert.equal(dog(192, 'large').humanAge, 99);
  assert.equal(dog(193, 'large').humanAge, null);
  assert.equal(dog(108, 'small').stage, 'Mature adult');
  assert.equal(dog(108, 'large').stage, 'Senior');
});

test('cat milestones and life stage boundaries follow the source chart', () => {
  const cat = (age) => calculatePet({ petKey: 'cat', age, mode: 'age' });
  assert.equal(cat(6).humanAge, 10);
  assert.equal(cat(7).stage, 'Junior');
  assert.equal(cat(24).humanAge, 24);
  assert.equal(cat(130).stage, 'Mature adult');
  assert.equal(cat(132).stage, 'Senior');
  assert.equal(cat(180).stage, 'Super senior');
  assert.equal(cat(300).humanAge, 116);
  assert.equal(cat(301).humanAge, null);
});

test('each small mammal has its own life-stage bands and omits human years', () => {
  const age = 24;
  const results = ['rabbit', 'hamster', 'guinea-pig'].map((petKey) => calculatePet({ petKey, age, mode: 'age' }));
  assert.deepEqual(results.map((result) => result.stage), ['Adult', 'Senior', 'Adult']);
  assert.ok(results.every(({ humanAge, hasComparison }) => humanAge === null && !hasComparison));
  assert.equal(calculatePet({ petKey: 'rabbit', age: 72, mode: 'age' }).stage, 'Senior transition');
  assert.equal(calculatePet({ petKey: 'guinea-pig', age: 72, mode: 'age' }).stage, 'Older adult');
});

test('bird reference and life stage depend on species, unknown birds have no estimate', () => {
  const bird = (variantKey) => calculatePet({ petKey: 'bird', variantKey, age: 72, mode: 'lifespan' });
  assert.deepEqual(bird('budgie').reference, [72, 120]);
  assert.deepEqual(bird('cockatiel').reference, [120, 168]);
  assert.deepEqual(bird('congo').reference, [540, 660]);
  assert.deepEqual(bird('timneh').reference, [480, 600]);
  assert.equal(bird('budgie').stage, 'Older adult');
  assert.equal(bird('congo').stage, 'Adult');
  assert.equal(bird('other').reference, null);
  assert.equal(bird('other').remaining, null);
  assert.equal(bird('other').stage, null);
});

test('lifespan subtraction floors the low bound and stops at the upper bound', () => {
  const rabbit = (age) => calculatePet({ petKey: 'rabbit', age, mode: 'lifespan' });
  assert.deepEqual(rabbit(54).remaining, [42, 90]);
  assert.deepEqual(rabbit(108).remaining, [0, 36]);
  assert.deepEqual(rabbit(143).remaining, [0, 1]);
  assert.equal(rabbit(144).remaining, null);
  assert.equal(rabbit(144).beyondReference, true);
  assert.equal(rabbit(200).remaining, null);
});

test('type, breed, and environment choices keep their own published reference ranges', () => {
  const lifespan = (petKey, variantKey) => calculatePet({ petKey, variantKey, age: 0, mode: 'lifespan' });
  assert.deepEqual(lifespan('dog', 'chihuahua').reference, [180, 204]);
  assert.deepEqual(lifespan('dog', 'great-dane').reference, [96, 120]);
  assert.deepEqual(lifespan('cat', 'indoor').reference, [180, 240]);
  assert.deepEqual(lifespan('cat', 'general').reference, [156, 204]);
  assert.deepEqual(lifespan('hamster', 'chinese').reference, [18, 36]);
  assert.equal(lifespan('hamster', 'winterwhite').reference, null);
  assert.deepEqual(lifespan('guinea-pig').reference, [60, 96]);
  for (const petKey of Object.keys(pets)) assert.ok(lifespan(petKey).reference);
});

test('unknown pet and variant keys and raw invalid months are rejected', () => {
  assert.throws(() => calculatePet({ petKey: 'toString', age: 0, mode: 'age' }));
  assert.throws(() => calculatePet({ petKey: 'dog', variantKey: 'horse', age: 0, mode: 'age' }));
  assert.throws(() => calculatePet({ petKey: 'dog', age: 1.5, mode: 'age' }));
});
