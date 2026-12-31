if (typeof IntersectionObserver === 'function' && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const inset = Math.min(72, Math.round(innerHeight * 0.08));
  const reveals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      finish(entry.target);
    }
  }, { rootMargin: `0px 0px -${inset}px 0px` });

  function finish(element) {
    reveals.unobserve(element);
    element.classList.replace('reveal-pending', 'reveal-complete');
  }

  document.addEventListener('focusin', event => {
    const element = event.target.closest('.reveal-pending');
    if (element) finish(element);
    event.target.closest('.reveal-complete')?.classList.remove('reveal-complete');
  });

  document.addEventListener('animationend', event => {
    if (event.animationName === 'enter') event.target.classList.remove('reveal-complete');
  });

  document.querySelectorAll(
    '.services h2, .services > p, .cards article, .fern img, .fern > div, ' +
    '#gallery h2, .comparison, #reviews h2, .rating, #contact-title'
  ).forEach(element => {
    // Never dim something already on screen, including a direct anchor visit.
    if (element.getBoundingClientRect().top < innerHeight || element.matches(':focus-within')) return;
    reveals.observe(element);
    element.classList.add('reveal-pending');
  });
}
