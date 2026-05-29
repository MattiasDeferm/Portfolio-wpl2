 document.body.classList.add('js-loaded');

    const fadeEls = document.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.1 });

    fadeEls.forEach(el => observer.observe(el));

    // Trigger first visible elements
    document.querySelectorAll('.page-header, nav').forEach(el => {
    setTimeout(() => el.classList.add('visible'), 100);
});
