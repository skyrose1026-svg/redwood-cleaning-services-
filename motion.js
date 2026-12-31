// Elements stay visible by default. Animate only when the observer reports entry.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      reveals.unobserve(element);
      if (!element.matches(':focus-within')) element.classList.add('reveal');
    }
  });

  document.querySelectorAll(
    '.services h2, .services > p, .cards article, .fern img, .fern > div, ' +
    '#gallery h2, .comparison, #reviews h2, .rating, #contact-title'
  ).forEach(element => reveals.observe(element));

  document.addEventListener('focusin', event => {
    event.target.closest('.reveal')?.classList.remove('reveal');
  });
}
