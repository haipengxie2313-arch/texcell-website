(() => {
  document.documentElement.classList.add('js');
  const menu = document.querySelector('.menu');
  const nav = document.getElementById('primary-nav');
  const collapsed = window.matchMedia('(max-width: 850px)');
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.dataset.open = String(open);
  }
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && collapsed.matches && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  collapsed.addEventListener('change', () => setMenu(false));

  const params = new URLSearchParams(location.search);
  const selector = document.getElementById('inquiry-type');
  const type = params.get('type');
  if (selector && ['home', 'business', 'partner', 'other'].includes(type)) selector.value = type;
  const success = document.getElementById('form-success');
  if (success && params.get('sent') === '1') success.hidden = false;
})();
