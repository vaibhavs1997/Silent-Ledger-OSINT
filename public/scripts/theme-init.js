(() => {
  const stored = localStorage.getItem('silent-ledger-theme');
  const preferred = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  document.documentElement.dataset.theme =
    stored === 'light' || stored === 'dark' ? stored : preferred;
})();
