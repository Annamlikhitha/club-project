// landing.js — Scroll-triggered animations for event cards

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.event-card, .stat-card');

    if (!cards.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = 'slideUp 0.7s ease-out forwards';
                    entry.target.style.opacity   = '1';
                }, i * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });
});
