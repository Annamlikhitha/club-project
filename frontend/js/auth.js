// auth.js — View switching + sliding panel + multi-step form

// ─────────────────────────────────────────────
//  VIEW HELPERS
// ─────────────────────────────────────────────

function hideAll() {
    document.querySelectorAll('.view').forEach(v => {
        v.classList.remove('active');
        v.classList.add('hidden');
    });
}

function showLanding() {
    hideAll();
    const landing = document.getElementById('view-landing');
    landing.classList.remove('hidden');
    landing.classList.add('active');
}

function showAuth(type) {
    hideAll();
    const auth = document.getElementById('view-auth');
    auth.classList.remove('hidden');
    auth.classList.add('active');
    togglePanel(type === 'register');
}

function showChangePassword() {
    hideAll();
    const cp = document.getElementById('view-change-password');
    cp.classList.remove('hidden');
    cp.classList.add('active');
}

// ─────────────────────────────────────────────
//  SLIDING PANEL TOGGLE
// ─────────────────────────────────────────────

function togglePanel(showRegister) {
    const container = document.getElementById('auth-container');
    if (showRegister) {
        container.classList.add('right-panel-active');
    } else {
        container.classList.remove('right-panel-active');
    }
}

// ─────────────────────────────────────────────
//  INIT on DOM ready
// ─────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

    // Overlay panel buttons
    document.getElementById('signUp').addEventListener('click', () => togglePanel(true));
    document.getElementById('signIn').addEventListener('click', () => togglePanel(false));

    // Nav buttons
    document.getElementById('nav-login-btn').addEventListener('click',    () => showAuth('login'));
    document.getElementById('nav-register-btn').addEventListener('click', () => showAuth('register'));

    // ── Multi-step form ──
    const formSteps    = document.querySelectorAll('.form-step');
    const stepDots     = document.querySelectorAll('.step');
    const stepLines    = document.querySelectorAll('.step-line');
    let   current      = 0;

    function goTo(index) {
        formSteps[current].classList.remove('active');
        current = index;
        formSteps[current].classList.add('active');

        // Update stepper dots
        stepDots.forEach((dot, i) => {
            dot.classList.toggle('active', i <= current);
        });

        // Update connector lines
        stepLines.forEach((line, i) => {
            line.classList.toggle('active', i < current);
        });
    }

    document.querySelectorAll('.btn-next').forEach(btn => {
        btn.addEventListener('click', () => {
            if (current < formSteps.length - 1) goTo(current + 1);
        });
    });

    document.querySelectorAll('.btn-prev').forEach(btn => {
        btn.addEventListener('click', () => {
            if (current > 0) goTo(current - 1);
        });
    });

    // Reset stepper when switching to register panel
    document.getElementById('signUp').addEventListener('click', () => {
        goTo(0);
    });
});
