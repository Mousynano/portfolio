document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const languageSwitch = event.target.closest('[data-locale-choice]');
  if (languageSwitch) {
    try { localStorage.setItem('portfolio-locale', languageSwitch.dataset.localeChoice); }
    catch { /* The link still works when browser storage is unavailable. */ }
  }
});

const filterPanel = document.querySelector('[data-filter-panel]');
if (filterPanel) {
  const cards = [...document.querySelectorAll('[data-project-card]')];
  const groups = [...document.querySelectorAll('[data-project-group]')];
  const count = document.querySelector('[data-filter-count]');
  const empty = document.querySelector('[data-filter-empty]');
  filterPanel.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    let shown = 0;
    for (const card of cards) {
      card.hidden = button.dataset.filter !== 'all' && !card.dataset.interests.split(' ').includes(button.dataset.filter);
      if (!card.hidden) shown += 1;
    }
    for (const group of groups) group.hidden = !group.querySelector('[data-project-card]:not([hidden])');
    for (const item of filterPanel.querySelectorAll('button[data-filter]')) item.setAttribute('aria-pressed', String(item === button));
    count.textContent = String(shown);
    empty.hidden = shown > 0;
  });
}

// The native link also works without JavaScript. Space activates its switch role.
document.querySelector('[data-locale-choice]')?.addEventListener('keydown', (event) => {
  if (event.key === ' ') { event.preventDefault(); event.currentTarget.click(); }
});
