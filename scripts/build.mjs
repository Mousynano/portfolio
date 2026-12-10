import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'src');
const dist = path.join(root, 'dist');
const locales = ['en', 'id'];
const esc = (v = '') => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
const pick = (v, locale) => v && typeof v === 'object' && !Array.isArray(v) ? (v[locale] ?? v.en ?? '') : (v ?? '');
const projectTitle = (project, locale) => pick(project.displayTitle, locale) || project.title;
const choose = (locale, en, id) => locale === 'en' ? en : id;
const template = (source, vars) => source.replace(/{{([a-zA-Z0-9]+)}}/g, (_, key) => vars[key] ?? '');

const labels = {
  en: {
    home: 'Home', work: 'Work', resume: 'Resume', skip: 'Skip to content', nav: 'Main navigation',
    viewWork: 'Explore my work', download: 'Download CV (English)', read: 'Read the story',
    featured: 'A few things I’ve worked on', featuredTitle: 'Small details. Real-world problems.',
    featuredCopy: 'Software delivery, everyday access, and a question about keeping a safe distance. Each project starts with a different problem.',
    outcome: 'What came out of it', contribution: 'My contribution', experience: 'Along the way',
    experienceTitle: 'Working with people. Building useful things.', more: 'More from the workbench', moreTitle: 'A few other things worth opening.',
    all: 'All work', systems: 'Backend & infrastructure', products: 'Products', embedded: 'Embedded', research: 'Research',
    workTitle: 'Different problems. Plenty of curiosity.', workCopy: 'A collection of systems, useful little tools, and research. Pick something that interests you.',
    filter: 'Browse by interest', count: 'projects shown', empty: 'No projects in this category yet.',
    productsTitle: 'Things built to be used.', productsCopy: 'From internal tools to public products and small devices.',
    researchTitle: 'Questions worth exploring.', researchCopy: 'Simulation, experimentation, and research collaborations. Each story explains my part in the work.',
    how: 'How I approach the work', howTitle: 'Understand it. Build it. Check it.',
    contactTitle: 'Have something interesting in mind?', contactCopy: 'I’m looking for early-career software and platform engineering opportunities. Happy to talk about a role, a project, or a useful engineering problem.',
    email: 'Say hello', linkedin: 'Find me on LinkedIn', role: 'My role', period: 'When', context: 'Where', status: 'Status',
    back: 'All projects', contents: 'In this story', resumeTitle: 'A little more about me.',
    resumeCopy: 'Software engineering, hands-on infrastructure, and the habit of following a problem across the boundaries between them.',
    experienceLabel: 'Experience', tools: 'Tools I work with', education: 'Education', credentials: 'Courses & credentials',
    educationCopy: 'Bachelor of Engineering in Computer Engineering', degreeDetail: 'Graduated March 2026 · GPA 3.72 / 4.00 · Cum Laude',
    educationNote: 'Thesis: optimization and safety-oriented evaluation of adaptive cruise control.',
    proof: 'A few concrete details', updated: 'Content reviewed December 2026',
    footer: 'Made with curiosity, a little ink, and a lot of debugging.',
    articleCta: 'Want to talk through the details?', articleContact: 'I’m happy to discuss the decisions, trade-offs, and lessons behind the work.'
  },
  id: {
    home: 'Beranda', work: 'Proyek', resume: 'Resume', skip: 'Lewati ke konten', nav: 'Navigasi utama',
    viewWork: 'Jelajahi karya saya', download: 'Unduh CV (Inggris)', read: 'Baca ceritanya',
    featured: 'Beberapa hal yang saya kerjakan', featuredTitle: 'Detail kecil. Masalah nyata.',
    featuredCopy: 'Pengiriman software, akses sehari-hari, dan pertanyaan tentang menjaga jarak aman. Setiap proyek dimulai dari masalah yang berbeda.',
    outcome: 'Hasilnya', contribution: 'Kontribusi saya', experience: 'Sepanjang perjalanan',
    experienceTitle: 'Bekerja bersama. Membangun yang berguna.', more: 'Lainnya dari meja kerja', moreTitle: 'Beberapa karya lain untuk dijelajahi.',
    all: 'Semua proyek', systems: 'Backend & infrastruktur', products: 'Produk', embedded: 'Embedded', research: 'Riset',
    workTitle: 'Masalah beragam. Rasa ingin tahu yang sama.', workCopy: 'Kumpulan sistem, alat kecil yang berguna, dan riset. Pilih cerita yang menarik bagimu.',
    filter: 'Jelajahi berdasarkan minat', count: 'proyek ditampilkan', empty: 'Belum ada proyek dalam kategori ini.',
    productsTitle: 'Dibangun untuk digunakan.', productsCopy: 'Dari alat internal hingga produk publik dan perangkat kecil.',
    researchTitle: 'Pertanyaan yang layak ditelusuri.', researchCopy: 'Simulasi, eksperimen, dan kolaborasi riset. Setiap cerita menjelaskan peran saya dalam pengerjaannya.',
    how: 'Cara saya bekerja', howTitle: 'Pahami. Bangun. Periksa.',
    contactTitle: 'Punya sesuatu yang menarik untuk dibangun?', contactCopy: 'Saya mencari peluang awal karier di software dan platform engineering. Senang berdiskusi tentang posisi, proyek, atau masalah engineering yang berguna.',
    email: 'Mari menyapa', linkedin: 'Temui saya di LinkedIn', role: 'Peran saya', period: 'Periode', context: 'Konteks', status: 'Status',
    back: 'Semua proyek', contents: 'Dalam cerita ini', resumeTitle: 'Sedikit lebih dekat.',
    resumeCopy: 'Software engineering, pengalaman langsung dengan infrastruktur, dan kebiasaan menelusuri masalah hingga melewati batas keduanya.',
    experienceLabel: 'Pengalaman', tools: 'Alat yang saya gunakan', education: 'Pendidikan', credentials: 'Pelatihan & kredensial',
    educationCopy: 'Sarjana Teknik Komputer', degreeDetail: 'Lulus Maret 2026 · IPK 3,72 / 4,00 · Cum Laude',
    educationNote: 'Skripsi: optimasi dan evaluasi adaptive cruise control yang berorientasi keselamatan.',
    proof: 'Beberapa detail konkret', updated: 'Konten ditinjau Desember 2026',
    footer: 'Dibuat dengan rasa ingin tahu, sedikit tinta, dan banyak debugging.',
    articleCta: 'Ingin membahas detailnya?', articleContact: 'Saya senang mendiskusikan keputusan, trade-off, dan pelajaran di balik pengerjaannya.'
  }
};

function inlineMarkdown(text) {
  return esc(text).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_match, label, url) => {
      if (!/^(https?:\/\/|mailto:|\/|#)/.test(url)) return label;
      return `<a href="${url}"${/^https?:/.test(url) ? ' target="_blank" rel="noreferrer"' : ''}>${label}</a>`;
    });
}

function markdown(raw) {
  const out = [];
  let paragraph = [], list = null;
  const flush = () => { if (paragraph.length) out.push(`<p>${inlineMarkdown(paragraph.join(' '))}</p>`); paragraph = []; };
  const closeList = () => { if (list) out.push(`</${list}>`); list = null; };
  for (const sourceLine of raw.replaceAll('\r\n', '\n').split('\n')) {
    const line = sourceLine.trimEnd();
    if (!line.trim()) { flush(); closeList(); continue; }
    const image = line.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/);
    const heading = line.match(/^(#{2,3})\s+(.+)$/);
    const quote = line.match(/^>\s?(.*)$/);
    const item = line.match(/^([-*]|\d+\.)\s+(.+)$/);
    if (image) {
      flush(); closeList();
      out.push(`<figure class="article-figure"><img src="${esc(image[2])}" alt="${esc(image[1])}" loading="lazy" decoding="async">${image[3] ? `<figcaption>${inlineMarkdown(image[3])}</figcaption>` : ''}</figure>`);
    } else if (heading) {
      flush(); closeList();
      const level = heading[1].length;
      const id = heading[2].toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
      out.push(`<h${level} id="${esc(id)}">${inlineMarkdown(heading[2])}</h${level}>`);
    } else if (quote) {
      flush(); closeList(); out.push(`<blockquote><p>${inlineMarkdown(quote[1])}</p></blockquote>`);
    } else if (item) {
      flush(); const wanted = /^\d/.test(item[1]) ? 'ol' : 'ul';
      if (list !== wanted) { closeList(); list = wanted; out.push(`<${wanted}>`); }
      out.push(`<li>${inlineMarkdown(item[2])}</li>`);
    } else paragraph.push(line.trim());
  }
  flush(); closeList(); return out.join('\n');
}

function star() {
  return '<svg viewBox="0 0 50 50" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M25 3q1 19 20 22-20 2-20 22Q24 28 4 25 23 22 25 3Z"/></svg>';
}

function header(site, locale, active, currentPath) {
  const L = labels[locale], other = locale === 'en' ? 'id' : 'en';
  const nav = (key, text, suffix) => `<a href="/${locale}/${suffix}"${active === key ? ' aria-current="page"' : ''}>${text}</a>`;
  return `<header class="site-header"><nav class="nav" aria-label="${L.nav}">
    <a class="brand" href="/${locale}/" aria-label="${esc(site.name)} — ${L.home}">${star()}<span>Fauzi<span class="brand-stop">.</span></span></a>
    <div class="nav-links">${nav('home', L.home, '')}${nav('work', L.work, 'work/')}${nav('resume', L.resume, 'resume/')}</div>
    <a class="language-switch" role="switch" aria-checked="${locale === 'id'}" data-locale-choice="${other}" href="${esc(currentPath.replace(`/${locale}/`, `/${other}/`))}"
      aria-label="${choose(locale, 'Language: English. Switch to Indonesian.', 'Bahasa: Indonesia. Ganti ke Inggris.')}" lang="${other}" hreflang="${other}">
      <span class="language-option${locale === 'en' ? ' selected' : ''}">EN</span><span class="language-option${locale === 'id' ? ' selected' : ''}">ID</span>
    </a></nav></header>`;
}

function footer(site, locale) {
  const L = labels[locale];
  return `<footer class="site-footer"><div><a class="footer-name" href="/${locale}/">${esc(site.shortName)}.</a><p>${L.footer}</p></div><div class="footer-links"><a href="mailto:${esc(site.email)}">Email</a><a href="${esc(site.linkedin)}" target="_blank" rel="noreferrer">LinkedIn</a><a href="${esc(site.github)}" target="_blank" rel="noreferrer">GitHub</a><small>© ${new Date().getFullYear()} · ${L.updated}</small></div></footer>`;
}

function tags(project, locale) {
  return `<ul class="tags" aria-label="${choose(locale, 'Technologies', 'Teknologi')}">${project.tags.slice(0, 4).map(tag => `<li>${esc(locale === 'id' ? ({'Deployment systems':'Sistem deployment','Simulation':'Simulasi','Optimization':'Optimasi','Statistical analysis':'Analisis statistik','Ranking':'Pemeringkatan','Concurrency':'Konkurensi','Local-first':'Beroperasi lokal','Data pipelines':'Pipeline data','Testing':'Pengujian','Reproducibility':'Reproduksibilitas','Sensors':'Sensor','Fuzzy logic':'Logika fuzzy','Research review':'Review riset'}[tag] || tag) : tag)}</li>`).join('')}</ul>`;
}

function projectImage(project, locale, eager = false) {
  return `<img src="${esc(project.cover)}" alt="${esc(pick(project.coverAlt, locale))}" width="800" height="520" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function projectCard(project, locale) {
  const L = labels[locale], href = `/${locale}/work/${project.slug}/`;
  const interests = [...new Set([
    ...(project.categories.includes('backend') || project.categories.includes('infra') ? ['systems'] : []),
    ...(project.progression === 'public' || project.slug === 'eventalpha' ? ['products'] : []),
    ...(project.categories.includes('embedded') ? ['embedded'] : []),
    ...(project.progression === 'research' ? ['research'] : [])
  ])];
  return `<article class="project-card" data-project-card data-interests="${interests.join(' ')}"><a class="project-visual" href="${href}" aria-label="${esc(projectTitle(project, locale))} — ${L.read}">${projectImage(project, locale)}</a><div class="project-body"><span class="status-label status-${esc(project.progression)}">${esc(pick(project.progressionLabel, locale))}</span><h3><a href="${href}">${esc(projectTitle(project, locale))}</a></h3><p>${esc(pick(project.summary, locale))}</p>${tags(project, locale)}<a class="text-link" href="${href}">${L.read}</a></div></article>`;
}

function featuredProject(project, locale) {
  const L = labels[locale], href = `/${locale}/work/${project.slug}/`;
  return `<article class="featured-project project-${esc(project.slug)}"><a class="featured-visual" href="${href}" aria-label="${esc(projectTitle(project, locale))} — ${L.read}">${projectImage(project, locale)}</a><div class="featured-copy"><p class="hand-note">${esc(pick(project.kicker, locale))}</p><span class="status-label status-${esc(project.progression)}">${esc(pick(project.progressionLabel, locale))}</span><h3><a href="${href}">${esc(projectTitle(project, locale))}</a></h3><p>${esc(pick(project.summary, locale))}</p><p class="project-result"><strong>${L.outcome}</strong> ${esc(pick(project.outcome, locale))}</p>${tags(project, locale)}<a class="button secondary" href="${href}">${L.read}</a></div></article>`;
}

function experience(site, locale, expanded = false) {
  const L = labels[locale];
  return `<div class="experience-list">${site.experience.map(item => `<article class="experience-entry"><div class="experience-date">${esc(pick(item.period, locale))}</div><div><h3>${esc(pick(item.title, locale))}</h3><p class="company">${esc(item.company)}</p><p>${esc(pick(item.summary, locale))}</p>${expanded ? `<ul>${item.bullets.map(bullet => `<li>${esc(pick(bullet, locale))}</li>`).join('')}</ul>` : ''}<a class="text-link" href="/${locale}/work/${item.slug}/">${L.read}</a></div></article>`).join('')}</div>`;
}

function contact(site, locale, article = false) {
  const L = labels[locale];
  return `<section class="contact-section" id="contact"><div class="contact-doodle" aria-hidden="true">${star()}</div><p class="hand-note">${choose(locale, 'Let’s make something useful.', 'Mari membangun yang berguna.')}</p><h2>${article ? L.articleCta : L.contactTitle}</h2><p>${article ? L.articleContact : L.contactCopy}</p><div class="cta-row"><a class="button" href="mailto:${esc(site.email)}">${L.email}</a><a class="text-link" href="${esc(site.linkedin)}" target="_blank" rel="noreferrer">${L.linkedin}</a></div></section>`;
}

function home(site, projects, locale) {
  const L = labels[locale], profile = site.profile;
  const featured = projects.filter(p => p.featured).sort((a, b) => a.homeOrder - b.homeOrder);
  const more = ['magangradar', 'fingerprint-attendance', 'domaindesk'].map(slug => projects.find(p => p.slug === slug));
  return `<div class="page-shell"><section class="hero"><div class="hero-copy"><p class="intro-note hand-note">${choose(locale, 'Hello, I’m Fauzi.', 'Halo, saya Fauzi.')}</p><p class="eyebrow">${esc(pick(profile.role, locale))}</p><h1>${esc(pick(profile.headlineLead, locale))}<br><span class="marker">${esc(pick(profile.headlineMark, locale))}</span></h1><p class="hero-lede">${esc(pick(profile.summary, locale))}</p><div class="cta-row"><a class="button" href="/${locale}/work/">${L.viewWork}</a><a class="text-link" href="${esc(site.resume)}" target="_blank" rel="noreferrer">${L.download}</a></div><p class="availability">${esc(pick(profile.availability, locale))}</p></div><figure class="hero-figure"><img src="/assets/images/doodles/maker-at-work.png" width="1536" height="1024" fetchpriority="high" alt="${choose(locale, 'A hand-drawn maker connecting a laptop, small servers, and a controller on a workbench.', 'Ilustrasi pembuat yang menghubungkan laptop, server kecil, dan controller di meja kerja.')}"><figcaption class="hand-note">${choose(locale, 'A little code. A lot of figuring things out.', 'Sedikit kode. Banyak mencari jalan keluarnya.')}</figcaption></figure></section>
    <section class="proof-strip" aria-label="${L.proof}">${site.proof.map(item => `<a href="/${locale}/work/${item.slug}/"><strong>${esc(locale === 'id' && item.idValue ? item.idValue : item.value)}</strong><span>${esc(item[locale])}</span></a>`).join('')}</section>
    <section class="section" id="selected-work"><div class="section-header"><p class="eyebrow">${L.featured}</p><h2>${L.featuredTitle}</h2><p>${L.featuredCopy}</p></div><div class="featured-list">${featured.map(p => featuredProject(p, locale)).join('')}</div></section>
    <section class="section experience-section"><div class="section-header"><p class="eyebrow">${L.experience}</p><h2>${L.experienceTitle}</h2></div>${experience(site, locale)}</section>
    <section class="section"><div class="section-header section-header-link"><div><p class="eyebrow">${L.more}</p><h2>${L.moreTitle}</h2></div><a class="text-link" href="/${locale}/work/">${L.all}</a></div><div class="project-grid more-grid">${more.map(p => projectCard(p, locale)).join('')}</div></section>
    <section class="section principles-section"><div class="section-header"><p class="eyebrow">${L.how}</p><h2>${L.howTitle}</h2></div><div class="principles">${site.principles.map(item => `<article><h3>${esc(pick(item.title, locale))}</h3><p>${esc(pick(item.description, locale))}</p></article>`).join('')}</div></section>${contact(site, locale)}</div>`;
}

function work(site, projects, locale) {
  const L = labels[locale];
  const filters = ['all', 'systems', 'products', 'embedded', 'research'];
  return `<div class="page-shell"><section class="page-hero work-hero"><div><p class="hand-note">${choose(locale, 'Notes from the workbench', 'Catatan dari meja kerja')}</p><h1>${L.workTitle}</h1><p class="hero-lede">${L.workCopy}</p></div><figure class="section-figure"><img src="/assets/images/doodles/workbench.png" width="1536" height="1024" fetchpriority="high" alt="${choose(locale, 'An open sketchbook surrounded by a server, a door model, a small car, and a circuit board.', 'Buku sketsa terbuka dikelilingi server, model pintu, mobil kecil, dan papan rangkaian.')}"><figcaption class="hand-note">${choose(locale, 'Different tools. The same curiosity.', 'Alat berbeda. Rasa ingin tahu yang sama.')}</figcaption></figure></section><section class="filter-panel" aria-label="${L.filter}" data-filter-panel><span class="filter-label">${L.filter}</span><div class="filter-buttons">${filters.map((key, index) => `<button type="button" data-filter="${key}" aria-pressed="${index === 0}">${L[key]}</button>`).join('')}</div></section><p class="filter-count" aria-live="polite" aria-atomic="true"><span data-filter-count>${projects.length}</span> ${L.count}</p><p data-filter-empty class="empty-state" hidden>${L.empty}</p><section class="work-group" data-project-group><div class="group-heading"><h2>${L.productsTitle}</h2><p>${L.productsCopy}</p></div><div class="project-grid work-grid">${projects.filter(p => p.progression !== 'research').map(p => projectCard(p, locale)).join('')}</div></section><section class="work-group" data-project-group><div class="group-heading"><h2>${L.researchTitle}</h2><p>${L.researchCopy}</p></div><div class="project-grid work-grid">${projects.filter(p => p.progression === 'research').map(p => projectCard(p, locale)).join('')}</div></section>${contact(site, locale)}</div>`;
}

function resume(site, projects, locale) {
  const L = labels[locale];
  return `<div class="page-shell"><section class="page-hero resume-hero"><div><p class="hand-note">${choose(locale, 'The person behind the projects', 'Orang di balik proyek-proyek ini')}</p><h1>${L.resumeTitle}</h1><p class="hero-lede">${L.resumeCopy}</p><div class="cta-row"><a class="button" href="${esc(site.resume)}" target="_blank" rel="noreferrer">${L.download}</a><a class="text-link" href="mailto:${esc(site.email)}">${L.email}</a></div></div><aside class="resume-visual"><figure class="section-figure"><img src="/assets/images/doodles/resume-story.png" width="1536" height="1024" fetchpriority="high" alt="${choose(locale, 'A hand-drawn maker reviewing a CV beside a stack of books and a small plant.', 'Ilustrasi pembuat yang meninjau CV di samping tumpukan buku dan tanaman kecil.')}"><figcaption class="hand-note">${choose(locale, 'A few chapters, and still learning.', 'Beberapa bab, dan masih terus belajar.')}</figcaption></figure><div class="resume-identity"><h2>${esc(site.name)}</h2><p>${esc(pick(site.profile.role, locale))}</p><p>${esc(pick(site.profile.location, locale))}</p><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></div></aside></section><section class="section"><div class="section-header"><p class="eyebrow">${L.experienceLabel}</p><h2>${L.experienceTitle}</h2></div>${experience(site, locale, true)}</section><section class="section"><div class="section-header"><p class="eyebrow">${L.tools}</p><h2>${choose(locale, 'The tools follow the problem.', 'Alat mengikuti masalahnya.')}</h2></div><div class="toolkit-grid">${site.toolkit.map(item => `<article><h3>${esc(pick(item.title, locale))}</h3><p>${esc(pick(item.items, locale))}</p></article>`).join('')}</div></section><section class="section"><div class="section-header"><p class="eyebrow">${choose(locale, 'Earlier projects', 'Proyek terdahulu')}</p><h2>${choose(locale, 'A few earlier building blocks.', 'Beberapa langkah sebelumnya.')}</h2></div><div class="earlier-grid">${site.earlierWork.map(item => `<article><p class="eyebrow">${esc(item.year)}</p><h3>${esc(pick(item.title, locale))}</h3><p>${esc(pick(item.description, locale))}</p></article>`).join('')}</div></section><section class="section education-section"><p class="eyebrow">${L.education}</p><h2>${L.educationCopy}</h2><p class="education-school">Universitas Negeri Semarang</p><p>${L.degreeDetail}</p><p>${L.educationNote}</p></section><section class="section" id="credentials"><div class="section-header"><p class="eyebrow">${L.credentials}</p><h2>${choose(locale, 'Still learning. Always useful.', 'Terus belajar. Terus berguna.')}</h2></div><div class="credential-grid">${site.credentials.map(item => `<a class="credential" href="${esc(item.url)}" target="_blank" rel="noreferrer"><strong>${esc(item.title)}</strong><span>${esc(item.issuer)} · ${esc(item.year)}</span><span class="credential-action">${choose(locale, 'View credential', 'Lihat kredensial')}</span></a>`).join('')}</div></section>${contact(site, locale)}</div>`;
}

function article(site, project, body, locale) {
  const L = labels[locale];
  const headings = [...body.matchAll(/<h2 id="([^"]+)">(.+?)<\/h2>/g)];
  const live = project.liveUrl ? `<a class="button" href="${esc(project.liveUrl)}" target="_blank" rel="noreferrer">${esc(pick(project.liveLabel, locale))}</a>` : '';
  return `<article class="article-shell"><header class="article-header"><a class="text-link breadcrumb" href="/${locale}/work/">${L.back}</a><p class="hand-note">${esc(pick(project.kicker, locale))}</p><h1>${esc(projectTitle(project, locale))}</h1><p class="article-deck">${esc(pick(project.summary, locale))}</p><dl class="article-meta">${[[L.role, project.role], [L.period, project.period], [L.context, project.organization], [L.status, project.progressionLabel]].map(([key, value]) => `<div><dt>${key}</dt><dd>${esc(pick(value, locale))}</dd></div>`).join('')}</dl><figure class="article-cover">${projectImage(project, locale, true)}<figcaption>${esc(pick(project.coverCaption, locale))}</figcaption></figure><div class="article-summary"><div><p class="eyebrow">${L.contribution}</p><p>${esc(pick(project.contribution, locale))}</p></div><div><p class="eyebrow">${L.outcome}</p><p>${esc(pick(project.outcome, locale))}</p></div></div>${live ? `<div class="article-actions">${live}</div>` : ''}</header><div class="article-layout"><nav class="article-toc" aria-label="${L.contents}"><p class="eyebrow">${L.contents}</p>${headings.map(([, id, title]) => `<a href="#${id}">${title}</a>`).join('')}</nav><div class="prose">${body}</div></div>${contact(site, locale, true)}</article>`;
}

async function copyDir(from, to) {
  await fs.mkdir(to, { recursive: true });
  for (const entry of await fs.readdir(from, { withFileTypes: true })) {
    const a = path.join(from, entry.name), b = path.join(to, entry.name);
    if (entry.isDirectory()) await copyDir(a, b);
    else await fs.copyFile(a, b);
  }
}

async function write(relativePath, content) {
  const target = path.join(dist, relativePath);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, content);
}

async function main() {
  const site = JSON.parse(await fs.readFile(path.join(src, 'data/site.json'), 'utf8'));
  const projects = JSON.parse(await fs.readFile(path.join(src, 'data/projects.json'), 'utf8'));
  const base = await fs.readFile(path.join(src, 'templates/base.html'), 'utf8');
  await fs.rm(dist, { recursive: true, force: true });
  await copyDir(path.join(root, 'public'), dist);
  await fs.mkdir(path.join(dist, 'assets'), { recursive: true });
  await fs.copyFile(path.join(src, 'styles/global.css'), path.join(dist, 'assets/global.css'));
  await fs.copyFile(path.join(root, 'public/site.js'), path.join(dist, 'assets/site.js'));
  await copyDir(path.join(src, 'images'), path.join(dist, 'assets/images'));
  const urls = [];
  async function renderPage(locale, relativePath, active, title, description, content, ogImage) {
    const currentPath = `/${locale}/${relativePath}`, baseUrl = site.siteUrl.replace(/\/$/, '');
    const alternates = locales.map(language => `<link rel="alternate" hreflang="${language}" href="${esc(baseUrl + currentPath.replace(`/${locale}/`, `/${language}/`))}">`).join('\n');
    const seoLinks = baseUrl ? `<link rel="canonical" href="${esc(baseUrl + currentPath)}">${alternates}<meta property="og:url" content="${esc(baseUrl + currentPath)}"><meta property="og:image" content="${esc(baseUrl + ogImage)}"><meta name="twitter:card" content="summary_large_image">` : '';
    const html = template(base, { locale, title: esc(title), description: esc(description), seoLinks, skipLabel: labels[locale].skip, header: header(site, locale, active, currentPath), content, footer: footer(site, locale) });
    await write(path.join(locale, relativePath, 'index.html'), html);
    urls.push(baseUrl + currentPath);
  }
  const ogImage = '/assets/images/doodles/maker-at-work.png';
  for (const locale of locales) {
    await renderPage(locale, '', 'home', `${site.name} | Software Engineer`, pick(site.profile.summary, locale), home(site, projects, locale), ogImage);
    await renderPage(locale, 'work/', 'work', `${labels[locale].work} | ${site.name}`, labels[locale].workCopy, work(site, projects, locale), ogImage);
    await renderPage(locale, 'resume/', 'resume', `${labels[locale].resume} | ${site.name}`, labels[locale].resumeCopy, resume(site, projects, locale), ogImage);
    for (const project of projects) {
      const body = markdown(await fs.readFile(path.join(src, 'portfolio', project.slug, `${locale}.md`), 'utf8'));
      await renderPage(locale, `work/${project.slug}/`, 'work', `${projectTitle(project, locale)} | ${site.name}`, pick(project.summary, locale), article(site, project, body, locale), ogImage);
    }
  }
  await write('index.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(site.name)}</title><script>let l='en';try{if(localStorage.getItem('portfolio-locale')==='id')l='id'}catch{}location.replace('/'+l+'/')</script><noscript><meta http-equiv="refresh" content="0;url=/en/"></noscript></head><body><a href="/en/">English</a> · <a href="/id/">Indonesia</a></body></html>`);
  await write('404.html', template(base, { locale: 'en', title: `Page not found | ${esc(site.name)}`, description: 'Find your way back to the portfolio.', seoLinks: '', skipLabel: 'Skip to content', header: header(site, 'en', '', '/en/'), footer: footer(site, 'en'), content: '<section class="page-shell error-page"><p class="hand-note">A small detour.</p><h1>This page is still a blank sheet.</h1><p>Let’s get you back to something useful.</p><a class="button" href="/en/">Back home</a></section>' }));
  if (site.siteUrl) {
    await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url => `<url><loc>${esc(url)}</loc></url>`).join('')}</urlset>`);
    await write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.siteUrl}/sitemap.xml\n`);
  }
  console.log(`Built ${projects.length} projects in ${locales.length} locales (${urls.length} content pages).`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
