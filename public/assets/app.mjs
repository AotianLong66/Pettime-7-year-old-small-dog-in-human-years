import { calculatePet, parseAge } from './models.mjs';
import { icon, resultMarkup, variantOptions } from './view.mjs';

for (const calculator of document.querySelectorAll('[data-calculator]')) {
  const form = calculator.querySelector('form');
  const result = calculator.querySelector('[data-result]');
  const variant = calculator.querySelector('[data-variant]');
  const error = calculator.querySelector('#age-error');
  const calculate = calculator.querySelector('[data-calculate]');
  const years = form.elements.years;
  const months = form.elements.months;
  const modeButtons = calculator.querySelectorAll('[data-mode]');
  const pet = form.elements.pet;
  let mode = calculator.dataset.mode;
  let hasResult = modeButtons.length > 0;

  function clearError() {
    error.hidden = true;
    error.textContent = '';
    years.removeAttribute('aria-invalid');
    months.removeAttribute('aria-invalid');
  }

  function clearResult() {
    if (!hasResult) return;
    result.innerHTML = resultMarkup(null, mode);
    delete result.dataset.resultCalculated;
    hasResult = false;
  }

  function refreshVariants() {
    variant.innerHTML = variantOptions(pet.value, mode, form.elements.variant?.value);
  }

  for (const button of modeButtons) {
    button.addEventListener('click', () => {
      if (mode === button.dataset.mode) return;
      mode = button.dataset.mode;
      calculator.dataset.mode = mode;
      const ageMode = mode === 'age';
      calculator.querySelector('#calculator-title').textContent = ageMode ? 'Pet Age Calculator' : 'Pet Lifespan Calculator';
      calculator.querySelector('[data-age-label]').textContent = ageMode ? 'Pet age' : 'Current age';
      calculate.innerHTML = `${icon(ageMode ? 'clock' : 'heart')} <span>${ageMode ? 'Calculate Age' : 'Calculate Lifespan'}</span> ${icon('arrow', 'button-arrow')}`;
      for (const toggle of modeButtons) toggle.setAttribute('aria-pressed', String(toggle === button));
      refreshVariants();
      clearError();
      hasResult = true;
      clearResult();
    });
  }

  form.addEventListener('input', (event) => {
    if (event.target.name === 'pet') refreshVariants();
    clearError();
    clearResult();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearError();
    let age;
    try {
      age = parseAge(years.value, months.value);
    } catch (problem) {
      const invalid = [years, months].filter((field) => field.value && !/^\d+$/.test(field.value.trim()));
      const target = invalid[0] || (Number(months.value) > 11 ? months : years);
      for (const field of invalid.length ? invalid : [target]) field.setAttribute('aria-invalid', 'true');
      error.textContent = problem.message;
      error.hidden = false;
      target.focus();
      clearResult();
      return;
    }

    const model = calculatePet({
      petKey: pet.value,
      variantKey: form.elements.variant?.value,
      age,
      mode,
    });
    result.innerHTML = resultMarkup(model, mode);
    if (pet.type !== 'hidden') result.querySelector('.result-method').href = `/${pet.value}-${mode}-calculator/#method`;
    result.dataset.resultCalculated = '';
    hasResult = true;
    document.dispatchEvent(new Event('pawyears:result'));
    if (window.matchMedia('(max-width: 760px)').matches) result.focus();
  });

  calculate.disabled = false;
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Loaded pages can still calculate when a service worker is unavailable.
    });
  });
}

void import('./ads.mjs').then(({ initAds }) => initAds()).catch(() => {
  // An unavailable ad module cannot block calculator initialization.
});
