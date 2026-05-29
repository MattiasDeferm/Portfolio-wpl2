
    // Scroll fade-in
    const fadeEls = document.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });

    fadeEls.forEach(el => observer.observe(el));

    // Trigger hero elements immediately
    document.querySelectorAll('#home .fade-up').forEach(el => {
    setTimeout(() => el.classList.add('visible'), 100);
});

    // Active nav on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
});
    navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--accent-light)' : '';
});
});
