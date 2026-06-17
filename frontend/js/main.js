// main.js — Theme Toggle + Particle Background

document.addEventListener('DOMContentLoaded', () => {

    // ── Theme Toggle ──
    const html        = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');

    const saved = localStorage.getItem('cc-theme') || 'light';
    html.setAttribute('data-theme', saved);
    themeToggle.textContent = saved === 'dark' ? '☀️' : '🌓';

    themeToggle.addEventListener('click', () => {
        const current  = html.getAttribute('data-theme');
        const next     = current === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', next);
        localStorage.setItem('cc-theme', next);
        themeToggle.textContent = next === 'dark' ? '☀️' : '🌓';
    });

    // ── Floating Particles ──
    const container = document.createElement('div');
    container.className = 'particles';
    document.body.appendChild(container);

    for (let i = 0; i < 18; i++) {
        const p    = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 40 + 10;
        Object.assign(p.style, {
            width:             `${size}px`,
            height:            `${size}px`,
            left:              `${Math.random() * 100}vw`,
            top:               `${Math.random() * 100 + 100}vh`,
            animationDuration: `${Math.random() * 12 + 10}s`,
            animationDelay:    `${Math.random() * 6}s`,
        });
        container.appendChild(p);
    }
});
