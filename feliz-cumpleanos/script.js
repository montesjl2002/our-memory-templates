// Contenido personalizable (lo escribe la app en content.js)
const CONTENT = window.TEMPLATE_CONTENT || {};
const SIMBOLO = CONTENT.simbolo || '❤';
const EMOJI_A = CONTENT.emoji_a || '🎂';
const EMOJI_B = CONTENT.emoji_b || '🎈';

// Fecha de nacimiento: "AAAA-MM-DD" o "AAAA-MM-DD HH:MM". Si no es válida, se usa la de ejemplo.
function parseStartDate(value) {
    const m = String(value || '').trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2}))?$/);
    if (m) {
        const d = new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), 0);
        if (!isNaN(d)) return d;
    }
    return new Date(2000, 0, 15, 0, 0, 0);
}
const BIRTH_DATE = parseStartDate(CONTENT.fecha_nacimiento);

// Suma meses sin desbordar (31 ene + 1 mes = 28/29 feb)
function addMonths(date, months) {
    const d = new Date(date.getTime());
    const day = d.getDate();
    d.setDate(1);
    d.setMonth(d.getMonth() + months);
    const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(day, lastDay));
    return d;
}

function elapsedSince(start, now) {
    if (start >= now) return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };

    let totalMonths = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
    if (addMonths(start, totalMonths) > now) totalMonths--;

    const anchor = addMonths(start, totalMonths);
    let rest = Math.floor((now - anchor) / 1000);

    const seconds = rest % 60; rest = Math.floor(rest / 60);
    const minutes = rest % 60; rest = Math.floor(rest / 60);
    const hours = rest % 24;
    const days = Math.floor(rest / 24);

    return { years: Math.floor(totalMonths / 12), months: totalMonths % 12, days, hours, minutes, seconds };
}

function pad(n) {
    return n < 10 ? `0${n}` : String(n);
}

function createDecorations() {
    const container = document.getElementById('decoration-container');
    const heartCount = 30;
    const cakeCount = 20;
    const balloonCount = 15;
    const flakeCount = 60;
    const confettiCount = 80;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.textContent = SIMBOLO;
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.fontSize = `${Math.random() * 2 + 2.5}rem`;
        heart.style.animationDelay = `${Math.random() * 15}s`;
        heart.style.animationDuration = `${10 + Math.random() * 15}s`;
        container.appendChild(heart);
    }
    for (let i = 0; i < cakeCount; i++) {
        const cake = document.createElement('div');
        cake.classList.add('cake');
        cake.textContent = EMOJI_A;
        cake.style.left = `${Math.random() * 100}%`;
        cake.style.fontSize = `${Math.random() * 2 + 2}rem`;
        cake.style.animationDelay = `${Math.random() * 10}s`;
        cake.style.animationDuration = `${15 + Math.random() * 25}s`;
        container.appendChild(cake);
    }
    for (let i = 0; i < balloonCount; i++) {
        const balloon = document.createElement('div');
        balloon.classList.add('balloon');
        balloon.textContent = EMOJI_B;
        balloon.style.left = `${Math.random() * 100}%`;
        balloon.style.fontSize = `${Math.random() * 2 + 2}rem`;
        balloon.style.animationDelay = `${Math.random() * 12}s`;
        balloon.style.animationDuration = `${18 + Math.random() * 20}s`;
        container.appendChild(balloon);
    }

    for (let i = 0; i < flakeCount; i++) {
        const flake = document.createElement('div');
        flake.classList.add('gold-flake');
        flake.style.left = `${Math.random() * 100}%`;
        const size = 10 + Math.random() * 25;
        flake.style.width = `${size}px`;
        flake.style.height = `${size}px`;
        if (Math.random() > 0.5) {
            flake.style.borderRadius = '3px';
            flake.style.transform = 'rotate(45deg)';
        }
        flake.style.animationDelay = `${Math.random() * 10}s`;
        flake.style.animationDuration = `${15 + Math.random() * 25}s`;
        container.appendChild(flake);
    }

    const confettiColors = ['var(--pink)', 'var(--gold)', 'var(--purple)', '#ff6b6b', '#4cd137'];
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = `${Math.random() * 100}%`;
        const size = 8 + Math.random() * 15;
        confetti.style.width = `${size}px`;
        confetti.style.height = `${size}px`;
        confetti.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        confetti.style.animationDelay = `${Math.random() * 15}s`;
        confetti.style.animationDuration = `${10 + Math.random() * 20}s`;
        container.appendChild(confetti);
    }
}

function createModalHearts() {
    const container = document.getElementById('modalHearts');
    const heartCount = 50;
    const colors = ['var(--pink)', 'var(--gold)', '#ffffff', 'var(--pink-dark)'];

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.textContent = SIMBOLO;
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.fontSize = `${Math.random() * 3 + 2}rem`;
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        heart.style.animationDelay = `${Math.random() * 10}s`;
        heart.style.animationDuration = `${8 + Math.random() * 12}s`;
        container.appendChild(heart);
    }
}

function updateDateTime() {
    const now = new Date();
    const t = elapsedSince(BIRTH_DATE, now);

    document.getElementById('years').textContent = t.years;
    document.getElementById('months').textContent = t.months;
    document.getElementById('days').textContent = t.days;
    document.getElementById('hours').textContent = pad(t.hours);
    document.getElementById('minutes').textContent = pad(t.minutes);
    document.getElementById('seconds').textContent = pad(t.seconds);

    document.getElementById('label-years').textContent = t.years === 1 ? 'Año' : 'Años';
    document.getElementById('label-months').textContent = t.months === 1 ? 'Mes' : 'Meses';
    document.getElementById('label-days').textContent = t.days === 1 ? 'Día' : 'Días';

    document.getElementById('current-date').textContent = now.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    document.getElementById('current-time').textContent = now.toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });
}

document.addEventListener('DOMContentLoaded', function() {
    createDecorations();
    createModalHearts();
    updateDateTime();
    setInterval(updateDateTime, 1000);

    document.getElementById('scrollDown').addEventListener('click', function() {
        window.scrollTo({
            top: document.querySelector('.counter-section').offsetTop,
            behavior: 'smooth'
        });
    });

    const modal = document.getElementById('surpriseModal');
    const btn = document.getElementById('btnSurprise');
    const closeBtn = document.getElementById('closeModal');

    btn.addEventListener('click', function() {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });

    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    modal.addEventListener('wheel', function(e) {
        const content = this.querySelector('.modal-content');
        const isAtTop = content.scrollTop === 0;
        const isAtBottom = content.scrollTop + content.clientHeight >= content.scrollHeight - 1;

        if ((isAtTop && e.deltaY < 0) || (isAtBottom && e.deltaY > 0)) {
            e.preventDefault();
        }
    });
});
