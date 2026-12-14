import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import config from '../site.config.mjs';
import { pets, sources } from '../public/assets/pet-data.mjs';
import { calculatePet } from '../public/assets/models.mjs';
import { escapeHtml as h, icon, resultMarkup, variantOptions } from '../public/assets/view.mjs';
import { hubCopy, petCopy } from './copy.mjs';
import { directAnswer, quickReference } from './references.mjs';

const root = fileURLToPath(new URL('../public/', import.meta.url));
const configuredOrigin = config.SITE_URL ? new URL(config.SITE_URL) : null;
if (configuredOrigin && (configuredOrigin.protocol !== 'https:' || configuredOrigin.href !== `${configuredOrigin.origin}/`)) {
  throw new Error('SITE_URL must be an HTTPS origin without a path, query, or credentials.');
}
const origin = configuredOrigin?.origin || 'https://pawyears.example';
const brand = 'PawYears';
const modes = { age: 'Age', lifespan: 'Lifespan' };
const entries = [];
const toolPath = (mode, petKey = 'pet') => `/${petKey}-${mode}-calculator/`;
const toolName = (mode, petKey) => `${pets[petKey]?.name || 'Pet'} ${modes[mode]} Calculator`;
const ad = (position) => `<aside class="ad-placement ad-${position}" data-ad-position="${position}" aria-label="Advertisement" hidden></aside>`;

function breadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">${items.map(({ path, name }, index) => index === items.length - 1
    ? `<span aria-current="page">${h(name)}</span>`
    : `<a href="${h(path)}">${h(name)}</a><span aria-hidden="true">/</span>`).join('')}</nav>`;
}

function structuredData(path, crumbs) {
  const schema = path === '/' ? {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: brand,
    url: origin + path,
  } : crumbs ? {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(({ name, path }, index) => ({
      '@type': 'ListItem', position: index + 1, name, item: origin + path,
    })),
  } : null;
  return schema ? `  <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>\n` : '';
}

function shell({ path, title, description, active, body, crumbs, noindex = false }) {
  const meta = (name, value) => value ? `<meta name="${name}" content="${h(value)}">` : '';
  const current = (destination) => active === destination ? ' aria-current="page"' : '';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#faf7f0">
  <title>${h(title)}</title>
  <meta name="description" content="${h(description)}">
  ${!configuredOrigin || noindex ? '<meta name="robots" content="noindex,follow">' : ''}
  <link rel="canonical" href="${h(origin + path)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${brand}">
  <meta property="og:title" content="${h(title)}">
  <meta property="og:description" content="${h(description)}">
  <meta property="og:url" content="${h(origin + path)}">
  <meta property="og:image" content="${h(origin)}/assets/social.jpg">
  <meta property="og:image:alt" content="A golden retriever beside an orange tabby">
  ${path === '/' ? meta('google-site-verification', config.GOOGLE_SITE_VERIFICATION) + meta('msvalidate.01', config.BING_SITE_VERIFICATION) : ''}
${structuredData(path, crumbs)}  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/styles.css">
  <script type="module" src="/assets/app.mjs"></script>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="PawYears home"><span class="brand-mark">${icon('paw')}</span><span>Paw<span class="brand-accent">Years</span></span></a>
    <nav class="top-nav" aria-label="Main navigation">
      <a href="${toolPath('age')}"${current('age')}>${icon('clock')}<span class="nav-full">Age Calculator</span><span class="nav-short">Pet Age</span></a>
      <a href="${toolPath('lifespan')}"${current('lifespan')}>${icon('heart')}<span class="nav-full">Lifespan Calculator</span><span class="nav-short">Lifespan</span></a>
      <a class="about-nav" href="/about/"${current('about')}>About</a>
    </nav>
  </div>
</header>
${ad('header')}
<main id="main">${body}</main>
${ad('footer')}
<footer class="site-footer">
  <div class="wrap footer-inner">
    <div><a class="brand" href="/" aria-label="PawYears home"><span class="brand-mark">${icon('paw')}</span><span>Paw<span class="brand-accent">Years</span></span></a><p>© ${new Date().getUTCFullYear()} PawYears. Pet ages stay on your device.</p></div>
    <nav aria-label="Site information"><a href="/about/">About</a><a href="/privacy-policy/">Privacy</a><a href="/terms/">Terms</a><a href="/contact/">Contact</a></nav>
  </div>
</footer>
</body>
</html>
`;
}

function calculator({ mode = 'age', petKey = '', home = false }) {
  const selected = petKey || 'dog';
  const other = mode === 'age' ? 'lifespan' : 'age';
  const modeNav = home ? `<div class="mode-nav" role="group" aria-label="Calculator mode">
    <button type="button" data-mode="age" aria-pressed="true">${icon('clock')} Pet Age</button>
    <button type="button" data-mode="lifespan" aria-pressed="false">${icon('heart')} Pet Lifespan</button>
  </div>` : `<a class="switch-tool" href="${toolPath(other, petKey || 'pet')}">${modes[other]} calculator ${icon('arrow')}</a>`;
  const species = petKey ? `<input type="hidden" name="pet" value="${petKey}">` : `<fieldset class="pet-field"><legend class="field-label">Choose a pet</legend><div class="pet-picker">
    ${Object.entries(pets).map(([key, pet]) => `<label class="pet-choice pet-${key}"><input type="radio" name="pet" value="${key}"${key === selected ? ' checked' : ''}><span>${icon(key)}<span>${pet.name}</span></span></label>`).join('')}
  </div></fieldset>`;
  const example = home ? calculatePet({ petKey: 'dog', age: 84, mode: 'age' }) : null;
  return `<section class="calculator wrap" id="calculator" data-calculator data-mode="${mode}" aria-labelledby="calculator-title">
  <div class="calculator-main">
    <div class="calculator-heading">
      <h2 id="calculator-title">${toolName(mode, petKey)}</h2>
      ${modeNav}
    </div>
    <form class="calculator-form" novalidate>
      ${species}
      <div class="input-grid">
        <div data-variant>${variantOptions(selected, mode)}</div>
        <fieldset class="age-fields">
          <legend class="field-label" data-age-label>${mode === 'age' ? 'Pet age' : 'Current age'}</legend>
          <div class="age-pair">
            <label class="age-entry"><span class="sr-only">Years</span><input inputmode="numeric" pattern="[0-9]*" name="years" maxlength="3" autocomplete="off" placeholder="0"${home ? ' value="7"' : ''} aria-describedby="age-error"><span aria-hidden="true">years</span></label>
            <label class="age-entry"><span class="sr-only">Months</span><input inputmode="numeric" pattern="[0-9]*" name="months" maxlength="2" autocomplete="off" placeholder="0" aria-describedby="age-error"><span aria-hidden="true">months</span></label>
          </div>
        </fieldset>
      </div>
      <p id="age-error" class="form-error" hidden></p>
      <button class="calculate-button" type="submit" disabled data-calculate>${icon(mode === 'age' ? 'clock' : 'heart')} <span>Calculate ${modes[mode]}</span> ${icon('arrow', 'button-arrow')}</button>
      <noscript><p class="form-error">Enable JavaScript in your browser to use the calculator. The methodology and FAQs are available below.</p></noscript>
    </form>
  </div>
  <section class="result-panel" aria-label="Calculation result" aria-live="polite" aria-atomic="true" tabindex="-1" data-result>${resultMarkup(example, mode, home, home ? '/dog-age-calculator/#method' : '#method')}</section>
</section>${ad('result')}`;
}

function faq(items) {
  return `<section class="faq-section" aria-labelledby="faq-title">
    <h2 id="faq-title">Frequently asked questions</h2>
    <div class="faq-list">${items.map(([question, answer]) => `<details><summary>${h(question)}${icon('chevron')}</summary><p>${h(answer)}</p></details>`).join('')}</div>
  </section>`;
}

function petTiles(mode = '', omit = '') {
  const cards = Object.entries(pets).filter(([key]) => key !== omit).map(([key, pet]) => `<article class="pet-tile pet-${key}">
    <span class="pet-tile-icon">${icon(key)}</span>
    <h3>${pet.name}</h3>
    <div class="pet-tile-links">
      ${(mode ? [mode] : ['age', 'lifespan']).map((target) => `<a href="${toolPath(target, key)}">${pet.name} ${modes[target].toLowerCase()} ${icon('external')}</a>`).join('')}
    </div>
  </article>`).join('');
  return `<section class="pet-directory wrap" aria-labelledby="pets-title"><h2 id="pets-title">${omit ? 'More pet calculators' : 'Explore by pet'}</h2><div class="pet-tiles">${cards}</div></section>`;
}

function methodology(mode, petKey, copy) {
  const profile = pets[petKey];
  const sourceKeys = profile?.[mode === 'age' ? 'ageSources' : 'lifespanSources'] || [...new Set(Object.values(pets).flatMap((pet) => pet[mode === 'age' ? 'ageSources' : 'lifespanSources']))];
  return `<section class="method-card" id="method" aria-labelledby="method-title">
    <h2 id="method-title">How the calculator works</h2>
    <p>${h(profile?.[mode === 'age' ? 'ageMethod' : 'lifeMethod'] || copy.paragraphs[0])}</p>
    ${mode === 'lifespan' && profile ? '<p>We subtract the current age from the published bounds. The remaining range is a statistical reference and cannot predict an individual pet’s lifespan.</p>' : ''}
    <h3>Sources</h3><ul>${sourceKeys.map((key) => `<li><a href="${h(sources[key].url)}">${h(sources[key].name)} ${icon('external')}</a></li>`).join('')}</ul>
  </section>`;
}

const homepageFaq = [
  ['Do the calculators cover all six pets?', 'Yes. Choose dog, cat, rabbit, hamster, guinea pig or bird. Some choices also let you select an adult size, breed, living environment or pet type.'],
  ['Which pets get a human-age estimate?', 'Dogs and cats get an approximate comparison when the age falls within a published chart. Rabbits, hamsters, guinea pigs and birds get a life stage when there is enough information.'],
  ['Can a lifespan calculator tell me how long my pet will live?', 'It can show how an age compares with published typical ranges. Individual health and circumstances can lead to a shorter or longer life.'],
  ['Does PawYears save the age I enter?', 'The calculator uses your age input in your browser. PawYears does not upload or store the numbers you enter.'],
];

const homepage = {
  path: '/', title: 'PawYears | Pet Age, Life Stages & Lifespan',
  description: 'Understand your pet’s age and life stage, compare dog and cat ages in human years, and explore published lifespans for six kinds of pets.',
  body: `<section class="hero wrap">
    <div class="hero-copy">
      <h1>Pet Age &amp;<br> <em>Lifespan</em> Calculators</h1>
      <p class="hero-description">Find your pet’s life stage, compare dog and cat ages in human years, and explore typical lifespans for six kinds of pets.</p>
      <a class="hero-link" href="#calculator">Try the calculator ${icon('arrow')}</a>
    </div>
    <figure class="hero-photo"><img src="/assets/pets-hero.webp" srcset="/assets/pets-hero-small.webp 640w, /assets/pets-hero.webp 1120w" sizes="(max-width: 570px) calc(100vw - 32px), (max-width: 760px) 540px, (max-width: 1170px) 47vw, 550px" width="1120" height="747" alt="A golden retriever and an orange tabby sitting together against a sage green backdrop" fetchpriority="high"></figure>
  </section>
  ${calculator({ home: true })}
  <p class="privacy-line wrap">${icon('shield')} Free to use. Your inputs stay on your device.</p>
  ${ad('content')}
  ${petTiles()}
  <div class="content-grid wrap">
    <section class="method-card home-method" id="method" aria-labelledby="method-title"><h2 id="method-title">Two ways to explore your pet’s age</h2>
      <a class="home-method-link" href="${toolPath('age')}">${icon('clock')}<span><strong>Pet Age Calculator</strong><small>Find a life stage or a human-year comparison.</small></span>${icon('arrow')}</a>
      <a class="home-method-link" href="${toolPath('lifespan')}">${icon('heart')}<span><strong>Pet Lifespan Calculator</strong><small>See typical lifespan ranges for six kinds of pets.</small></span>${icon('arrow')}</a>
    </section>
    ${faq(homepageFaq)}
  </div>`,
};
entries.push(homepage);

for (const mode of Object.keys(modes)) {
  for (const petKey of ['', ...Object.keys(pets)]) {
    const name = toolName(mode, petKey);
    const copy = petKey ? petCopy[petKey][mode] : hubCopy[mode];
    const path = toolPath(mode, petKey || 'pet');
    const crumbs = [{ path: '/', name: 'Home' }];
    if (petKey) crumbs.push({ path: toolPath(mode), name: toolName(mode) });
    crumbs.push({ path, name });
    const answer = directAnswer(mode, petKey);
    const other = mode === 'age' ? 'lifespan' : 'age';
    const related = petKey ? {
      text: mode === 'age' ? `Compare ${pets[petKey].name.toLowerCase()} lifespan ranges` : `Check your ${pets[petKey].name.toLowerCase()}’s life stage`,
      path: toolPath(other, petKey),
    } : {
      text: other === 'lifespan' ? 'Compare typical pet lifespans' : 'Find a pet’s age and life stage',
      path: toolPath(other),
    };
    entries.push({
      path, title: `${copy.title} | PawYears`, description: copy.lead, active: mode, crumbs,
      body: `<section class="tool-intro wrap">${breadcrumbs(crumbs)}<div class="tool-title">
        <span class="tool-icon pet-${petKey || 'general'}">${icon(petKey || (mode === 'age' ? 'clock' : 'heart'))}</span>
        <div><h1>${name}</h1><p>${h(answer || copy.lead)}</p><a class="reference-link" href="#quick-reference">See the ${mode === 'age' ? 'age chart' : 'lifespan ranges'} ${icon('arrow')}</a></div>
      </div></section>
      ${calculator({ mode, petKey })}
      <p class="privacy-line wrap">${icon('shield')} Your inputs stay on your device.</p>
      ${quickReference(mode, petKey, toolPath)}
      <div class="content-grid wrap">
        <section class="article-context"><h2>${h(copy.context)}</h2>${copy.paragraphs.map((paragraph) => `<p>${h(paragraph)}</p>`).join('')}
          <p><a class="reference-link" href="${related.path}">${h(related.text)} ${icon('arrow')}</a></p>
        </section>
        ${methodology(mode, petKey, copy)}
      </div>
      ${ad('content')}
      <div class="wrap faq-wrap">${faq(copy.faq)}</div>
      ${petTiles(mode, petKey)}`,
    });
  }
}

const contact = config.CONTACT_EMAIL
  ? `<p>Email <a href="mailto:${h(config.CONTACT_EMAIL)}">${h(config.CONTACT_EMAIL)}</a> with the page URL and a description of the issue. For a source correction, include a link to the relevant publication.</p>`
  : '<p>A public contact address will be listed when PawYears launches. The About page lists the organizations behind the calculator models.</p>';

const infoPages = [
  ['about', 'About PawYears', 'Learn how PawYears builds pet age and lifespan estimates and which veterinary and animal welfare sources it uses.', [
    ['Our calculators', 'PawYears helps pet owners place a pet’s age in context. Dog and cat human-year comparisons are approximate. For other animals, the focus is on broad life stages and published lifespan ranges.'],
    ['Our sources', 'We use publications from the American Kennel Club, AAHA, International Cat Care, the RSPCA, PetMD, the MSD Veterinary Manual and VCA Animal Hospitals. Each calculator links to the sources specific to that pet and calculation.'],
    ['How we maintain the models', 'The on-page tables and interactive tools use the same calculation data. The method on each page identifies published values and any broad stage groupings we use to interpret them.'],
    ['What the results mean', 'The lifespan feature uses published range endpoints and simple subtraction. It gives a statistical reference, with no individual lifespan guarantee. Contact a veterinarian for guidance about a specific pet.'],
  ]],
  ['privacy-policy', 'Privacy Policy', 'Read how PawYears processes pet ages locally in your browser and handles caching and future advertising.', [
    ['Calculator inputs', 'The site processes the numbers and pet types you enter in your browser. PawYears does not send those inputs to a server or save them to local storage.'],
    ['Site requests and offline access', 'The website host receives ordinary requests for web pages and static resources, which can include technical information such as your IP address and browser details. Your browser may cache site files for offline use. You can clear the cache through your browser’s site data settings.'],
    ['Advertising', 'Advertising is disabled by default. If Google AdSense is enabled in the future, this page will describe the data processing in use and the site will provide the applicable options through its configured consent platform.'],
  ]],
  ['contact', 'Contact PawYears', 'Find contact information for calculator feedback, sourcing corrections, and privacy questions.', [
    ['Feedback and questions', 'You can use the contact address below for site feedback, source corrections and privacy inquiries. Please keep personal or veterinary records out of your message.'],
    ['Veterinary questions', 'For questions about symptoms, nutrition, treatment or an individual prognosis, contact a veterinarian who knows your pet.'],
  ]],
  ['terms', 'Terms of Use', 'Learn the terms that apply when you use the PawYears pet age and lifespan calculators.', [
    ['Educational use', 'The site provides general educational information about pet ages and reported lifespans. Estimates reflect the assumptions and sources listed on each calculator.'],
    ['Health decisions', 'The tools provide statistical and developmental references for general information. They do not provide medical diagnosis, treatment advice or a lifespan guarantee. Consult a qualified veterinarian for decisions about an individual pet.'],
    ['External sources', 'The site links to third-party resources for reference. Those websites have their own terms and privacy practices. Sources and calculator methods may change as new information becomes available.'],
  ]],
];

const infoFaqs = {
  about: [['Where can I review the calculation sources?', 'Open the calculator for your pet and look for How the calculator works. That section lists the model, its limits and its sources.']],
  'privacy-policy': [['Can I remove the cached calculator pages?', 'Yes. Clearing PawYears site data through your browser settings removes the offline files and service worker cache.']],
  contact: [['What should I include in a calculator report?', 'Include the page address, the pet type, and the result you expected. A reference link is useful when reporting a source issue.']],
  terms: [['Can I use these results to plan medical care?', 'Use estimates for general education. A veterinarian can assess the needs and prognosis of an individual pet.']],
};

for (const [slug, title, description, sections] of infoPages) {
  const path = `/${slug}/`;
  const crumbs = [{ path: '/', name: 'Home' }, { path, name: title }];
  entries.push({
    path, title: `${title} | PawYears`, description, active: slug, crumbs,
    body: `<article class="legal wrap">${breadcrumbs(crumbs)}
      <h1>${title}</h1><p class="legal-lead">${h(description)}</p>
      ${sections.map(([heading, paragraph], index) => `<section><h2>${h(heading)}</h2><p>${h(paragraph)}</p>${slug === 'contact' && index === 0 ? contact : ''}</section>`).join('')}
${slug === 'about' ? '      <p class="legal-links"><a href="/contact/">Send a source correction</a></p>\n' : ''}      ${ad('content')}
      ${faq(infoFaqs[slug])}
      <p class="legal-links"><a href="${toolPath('age')}">Pet Age Calculator</a><a href="${toolPath('lifespan')}">Pet Lifespan Calculator</a></p>
    </article>`,
  });
}

const notFound = {
  path: '/404.html', title: 'Page not found | PawYears', description: 'Find the pet age and lifespan calculators on PawYears.', noindex: true,
  body: `<section class="legal wrap"><h1>Page not found</h1><p class="legal-lead">This address doesn’t point to a PawYears page.</p><a class="hero-link" href="/">Return to PawYears ${icon('arrow')}</a><p class="legal-links"><a href="${toolPath('age')}">Pet Age Calculator</a><a href="${toolPath('lifespan')}">Pet Lifespan Calculator</a></p></section>`,
};

const hash = createHash('sha256');
for (const entry of [...entries, notFound]) {
  const filename = entry.path.endsWith('/') ? join(root, entry.path, 'index.html') : join(root, entry.path);
  await mkdir(join(filename, '..'), { recursive: true });
  const html = shell(entry);
  await writeFile(filename, html);
  hash.update(html);
}

await writeFile(join(root, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
await writeFile(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.filter((entry) => !entry.noindex).map(({ path }) => `  <url><loc>${h(origin + path)}</loc></url>`).join('\n')}
</urlset>
`);

const assets = (await readdir(join(root, 'assets'))).filter((name) => /\.(mjs|css|svg|woff2|webp)$/.test(name)).sort();
for (const asset of assets) hash.update(await readFile(join(root, 'assets', asset)));
const worker = await readFile(new URL('./sw-template.js', import.meta.url), 'utf8');
hash.update(worker);
const offlineFiles = [...entries.map(({ path }) => path), '/favicon.svg', ...assets.map((asset) => `/assets/${asset}`)];
await writeFile(join(root, 'sw.js'), worker
  .replace('__VERSION__', hash.digest('hex').slice(0, 12))
  .replace('__FILES__', JSON.stringify(offlineFiles, null, 2)));

console.log(`Built ${entries.length} pages and a custom 404 in public/.`);
if (!configuredOrigin) console.log('Preview uses noindex and a reserved canonical origin. Set SITE_URL before publishing.');
