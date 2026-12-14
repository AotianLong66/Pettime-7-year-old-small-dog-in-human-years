import { formatAge, formatRange } from './models.mjs';
import { pets } from './pet-data.mjs';

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

export const icon = (name, className = '') => `<svg class="icon ${className}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><use href="/assets/icons.svg#${name}"></use></svg>`;

export function variantOptions(petKey, mode, lastValue) {
  const pet = pets[petKey];
  const label = mode === 'lifespan' ? pet.lifespanLabel || pet.selectLabel : pet.selectLabel;
  if (!label) return '';
  const entries = Object.entries(pet.variants).filter(([, variant]) => mode === 'lifespan' || (!variant.size && petKey !== 'cat'));
  const selected = entries.some(([key]) => key === lastValue) ? lastValue : pet.defaultVariant;
  return `<label class="field variant-field"><span class="field-label">${label}</span><span class="select-wrap"><select name="variant">${entries.map(([key, variant]) => `<option value="${key}"${key === selected ? ' selected' : ''}>${escapeHtml(variant.option || variant.label)}</option>`).join('')}</select>${icon('chevron')}</span></label>`;
}

export function resultMarkup(result, mode, example = false, methodHref = '#method') {
  if (!result) {
    const purpose = mode === 'age' ? 'see your pet’s age comparison or life stage' : 'compare your pet’s age with the published lifespan range';
    return `<div class="result-empty"><span class="result-mark">${icon(mode === 'age' ? 'clock' : 'heart')}</span><p class="result-caption">Your result</p><h3>Ready when you are</h3><p>Enter an age to ${purpose}.</p></div>`;
  }
  const stage = result.stage || 'Data insufficient';
  const detail = `<dl class="result-facts"><div><dt>Actual age</dt><dd>${formatAge(result.age)}</dd></div><div><dt>Life stage</dt><dd><span class="stage-pill">${escapeHtml(stage)}</span></dd></div></dl>`;
  if (mode === 'age') {
    const hasNumber = result.humanAge !== null;
    let explanation = 'This species is best described by its life stage. A reliable human-year comparison is unavailable.';
    if (!result.stage) explanation = 'There is insufficient information to estimate a life stage for this pet type and age.';
    if (result.hasComparison) explanation = hasNumber
      ? 'An approximate comparison based on the published age chart.'
      : 'This age is outside the published human-year chart. The life stage uses the pet’s actual age.';
    return `<div class="result-top"><h3>${example ? 'Example estimate' : 'Age estimate'}</h3><span class="result-mark">${icon('sparkle')}</span></div>
      <p class="result-value${hasNumber ? '' : ' result-words'}">${hasNumber ? `<span class="approx">~</span>${result.humanAge}<span class="result-unit">human years</span>` : escapeHtml(stage)}</p>
      ${detail}<p class="result-note">${explanation}</p><a class="result-method" href="${escapeHtml(methodHref)}">How it’s calculated ${icon('arrow')}</a>`;
  }
  const remaining = result.remaining ? formatRange(result.remaining) : 'Unavailable';
  let explanation = 'The remaining range is the distance to the published bounds using your pet’s current age.';
  if (result.beyondReference) explanation = 'Your pet has reached or passed the upper reference age. This range cannot estimate remaining time at this age.';
  if (!result.reference) explanation = result.note || 'There is insufficient data for a lifespan range.';
  return `<div class="result-top"><h3>Lifespan reference</h3><span class="result-mark">${icon('heart')}</span></div>
    <p class="result-value result-words">${result.reference ? formatRange(result.reference) : 'Data insufficient'}</p>
    ${detail}<dl class="result-remaining"><dt>Remaining reference range</dt><dd>${remaining}</dd></dl>
    <p class="result-note">${escapeHtml(explanation)} For statistical reference only. This is neither a medical diagnosis nor a lifespan guarantee.</p><a class="result-method" href="${escapeHtml(methodHref)}">See the calculation method ${icon('arrow')}</a>`;
}
