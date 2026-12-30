const menu = document.querySelector('[data-menu]');
if (menu) {
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  for (const type of ['click', 'focusin']) {
    document.addEventListener(type, (event) => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
  }
  window.matchMedia('(min-width: 60rem)').addEventListener('change', () => { menu.open = false; });
  window.addEventListener('pageshow', () => { menu.open = false; });
}

const copy = document.querySelector('[data-copy]');
if (copy && navigator.clipboard) {
  copy.hidden = false;
  const status = document.getElementById('copy-result');
  let reset;
  copy.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      status.textContent = copy.dataset.done;
    } catch {
      status.textContent = copy.dataset.error;
    }
    reset = setTimeout(() => { status.textContent = ''; }, 4000);
  });
}
