document.addEventListener('DOMContentLoaded', function () {
    // Our Memories edita solo lo que está entre las dos marcas (debe seguir siendo JSON válido).
    // om:config:start
    const CFG = {
        "heartEmoji": "❤️",
        "soundEnabled": true,
        "notificationEnabled": true,
        "notificationDelayMs": 1000,
        "openDelayMs": 1000,
        "floatingHeartsCount": 15,
        "fallingHeartsCount": 15,
        "explosionHeartsCount": 50
    };
    // om:config:end

    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const envelope = document.getElementById('envelope');
    const heartsContainer = document.getElementById('hearts-container');
    const floatingHearts = document.getElementById('floating-hearts');
    const fullscreenLetter = document.getElementById('fullscreen-letter');
    const closeBtn = document.getElementById('close-btn');
    const mainContainer = document.getElementById('main-container');
    const notification = document.getElementById('notification');

    if (CFG.notificationEnabled) {
        setTimeout(() => {
            notification.classList.add('show');
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }, CFG.notificationDelayMs);
    }

    function createFloatingHearts() {
        for (let i = 0; i < CFG.floatingHeartsCount; i++) {
            const heart = document.createElement('div');
            heart.textContent = CFG.heartEmoji;
            heart.classList.add('floating-heart');

            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = Math.random() * 100 + 'vh';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.animationDelay = Math.random() * 5 + 's';

            floatingHearts.appendChild(heart);
        }
    }

    function openEnvelope() {
        envelope.classList.add('open');
        mainContainer.classList.add('open-envelope');

        setTimeout(() => {
            fullscreenLetter.classList.add('active');
            document.body.style.overflow = 'hidden';
            createHeartExplosion();
        }, CFG.openDelayMs);

        createInitialHearts();
    }

    function closeFullscreenLetter() {
        fullscreenLetter.classList.remove('active');
        document.body.style.overflow = '';

        // Si hay un video dentro de la carta, se pausa al cerrar.
        fullscreenLetter.querySelectorAll('video').forEach(v => v.pause());

        setTimeout(() => {
            envelope.classList.remove('open');
            mainContainer.classList.remove('open-envelope');
        }, 300);
    }

    envelopeWrapper.addEventListener('click', openEnvelope);
    closeBtn.addEventListener('click', closeFullscreenLetter);

    fullscreenLetter.addEventListener('click', function (e) {
        if (e.target === fullscreenLetter) {
            closeFullscreenLetter();
        }
    });

    function createInitialHearts() {
        for (let i = 0; i < CFG.fallingHeartsCount; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.textContent = CFG.heartEmoji;
                heart.classList.add('heart-fall');

                heart.style.left = Math.random() * 100 + 'vw';
                const size = Math.random() * 30 + 15;
                heart.style.fontSize = size + 'px';
                const duration = Math.random() * 3 + 2;
                heart.style.animationDuration = duration + 's';

                heartsContainer.appendChild(heart);

                setTimeout(() => {
                    heart.remove();
                }, duration * 1000);
            }, i * 150);
        }
    }

    function createHeartExplosion() {
        const explosionContainer = document.createElement('div');
        explosionContainer.style.position = 'fixed';
        explosionContainer.style.top = '50%';
        explosionContainer.style.left = '50%';
        explosionContainer.style.transform = 'translate(-50%, -50%)';
        explosionContainer.style.zIndex = '100';
        document.body.appendChild(explosionContainer);

        for (let i = 0; i < CFG.explosionHeartsCount; i++) {
            const heart = document.createElement('div');
            heart.textContent = CFG.heartEmoji;
            heart.classList.add('heart-explosion');

            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 300 + 200;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;

            heart.style.setProperty('--tx', tx + 'px');
            heart.style.setProperty('--ty', ty + 'px');
            heart.style.fontSize = (Math.random() * 24 + 16) + 'px';
            heart.style.color = `hsl(${Math.random() * 360}, 100%, 65%)`;

            explosionContainer.appendChild(heart);
        }

        setTimeout(() => {
            explosionContainer.remove();
        }, 1500);
    }

    const specialName = document.querySelector('.special-name');
    if (specialName) {
        setInterval(() => {
            specialName.style.transform = `rotate(${Math.random() * 8 - 4}deg)`;
        }, 2000);
    }

    createFloatingHearts();

    function playSound() {
        if (!CFG.soundEnabled) return;
        try {
            const context = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = context.createOscillator();
            const gainNode = context.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(context.destination);

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(440, context.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(880, context.currentTime + 0.3);

            gainNode.gain.setValueAtTime(0.3, context.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.5);

            oscillator.start();
            oscillator.stop(context.currentTime + 0.5);
        } catch (e) {
            console.log("Audio no soportado en este navegador");
        }
    }

    envelopeWrapper.addEventListener('click', playSound);
});
