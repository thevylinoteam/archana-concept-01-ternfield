const menu = document.querySelector('.menu-button');
const navigation = document.querySelector('#nav');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  navigation.classList.toggle('open', open);
});
navigation.addEventListener('click', event => {
  if (!event.target.closest('a')) return;
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open menu');
});
const sectors = {
  built: ['01 / BUILT ENVIRONMENT','Better places begin with better questions.','How can a place work harder for the people who use it? This illustrative focus brings together long-range planning, operational realities, and human experience.'],
  energy: ['02 / ENERGY TRANSITION','Make change workable at every scale.','Moving toward cleaner systems calls for a practical sequence of decisions. This illustrative focus connects investment priorities with delivery and operational readiness.'],
  digital: ['03 / DIGITAL ENTERPRISE','Technology works when people can use it.','Modernisation is a human and operational challenge as much as a technical one. This illustrative focus puts adoption, clarity, and useful outcomes at the centre.']
};
const tabs = [...document.querySelectorAll('[role="tab"][data-sector]')];
function selectTab(tab) {
  tabs.forEach(item => {const active = item === tab; item.setAttribute('aria-selected', String(active)); item.tabIndex = active ? 0 : -1;});
  const [kicker,title,copy] = sectors[tab.dataset.sector];
  document.querySelector('#sector-kicker').textContent = kicker;
  document.querySelector('#sector-title').textContent = title;
  document.querySelector('#sector-copy').textContent = copy;
  document.querySelector('#sector-panel').setAttribute('aria-labelledby',tab.id);
}
tabs.forEach((tab,index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', event => {
    const next = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? (index + 1) % tabs.length : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? (index + tabs.length - 1) % tabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : null;
    if (next === null) return;
    event.preventDefault(); selectTab(tabs[next]); tabs[next].focus();
  });
});
document.querySelector('#year').textContent = new Date().getFullYear();
