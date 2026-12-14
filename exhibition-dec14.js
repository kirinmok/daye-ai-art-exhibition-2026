(() => {
  const link = document.querySelector('a[href="#refund-comparison"]');
  const comparison = document.getElementById('refund-comparison');
  if (link && comparison) link.addEventListener('click', () => { comparison.open = true; });
  if (comparison && location.hash === '#refund-comparison') comparison.open = true;
})();
