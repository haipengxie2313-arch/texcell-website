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

  const form = document.getElementById('inquiry');
  if (!form) return;
  const params = new URLSearchParams(location.search);
  const type = params.get('type');
  const choices = ['home', 'business', 'partner', 'other'];
  const selector = document.getElementById('inquiry-type');
  const feedback = document.getElementById('form-feedback');
  const button = form.querySelector('button[type=submit]');
  if (choices.includes(type)) selector.value = type;
  function report(message, kind) {
    feedback.textContent = message;
    feedback.dataset.kind = kind;
    feedback.hidden = false;
    feedback.focus();
  }
  form.addEventListener('input', () => {
    feedback.hidden = true;
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = document.getElementById('full-name');
    const note = document.getElementById('message');
    if (!name.value.trim() || !note.value.trim() || !choices.includes(selector.value)) {
      report('Enter a name and a short message, and choose an inquiry type. Your entries are still here.', 'error');
      return;
    }
    report('Preview complete. No inquiry was sent or saved.', 'success');
  });
  button.disabled = false;
})();
