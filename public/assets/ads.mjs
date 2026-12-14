import { adConfig } from './ads-config.mjs';

let scriptPromise;

function adsenseScript(publisherId) {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[data-pawyears-adsense]');
    const script = existing || document.createElement('script');
    script.addEventListener('load', resolve, { once: true });
    script.addEventListener('error', reject, { once: true });
    if (!existing) {
      script.dataset.pawyearsAdsense = '';
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`;
      document.head.append(script);
    }
  });
  return scriptPromise;
}

export async function initAds(config = adConfig) {
  const { hostname, protocol } = window.location;
  const publisher = config.ADSENSE_PUBLISHER_ID;
  if (!config.ADSENSE_ENABLED || protocol !== 'https:' || !config.PRODUCTION_HOSTS.includes(hostname)
      || !/^ca-pub-\d{16}$/.test(publisher) || typeof config.waitForConsent !== 'function') return;
  if (hostname === 'localhost' || hostname.endsWith('.localhost') || hostname.endsWith('.preview.chatgpt.site')) return;

  const placements = [...document.querySelectorAll('[data-ad-position]')].filter((placement) => {
    const slot = config[`AD_SLOT_${placement.dataset.adPosition.toUpperCase()}`];
    return typeof slot === 'string' && /^\d+$/.test(slot);
  });
  if (!placements.length) return;

  async function loadPlacement(placement) {
    if (!placement.hidden) return;
    const unit = document.createElement('ins');
    unit.className = 'adsbygoogle';
    unit.dataset.adClient = publisher;
    unit.dataset.adSlot = config[`AD_SLOT_${placement.dataset.adPosition.toUpperCase()}`];
    unit.dataset.adFormat = 'horizontal';
    unit.dataset.fullWidthResponsive = 'true';
    unit.style.display = 'block';
    placement.append(unit);
    placement.hidden = false;
    try {
      await adsenseScript(publisher);
      (window.adsbygoogle ||= []).push({});
    } catch {
      unit.remove();
      placement.hidden = true;
    }
  }

  try {
    if (await config.waitForConsent() !== true) return;
    for (const placement of placements) {
      if (placement.dataset.adPosition === 'result' && !document.querySelector('[data-result-calculated]')) {
        document.addEventListener('pawyears:result', () => void loadPlacement(placement), { once: true });
      } else {
        void loadPlacement(placement);
      }
    }
  } catch {
    // CMP failures leave every slot hidden and the calculator available.
  }
}
