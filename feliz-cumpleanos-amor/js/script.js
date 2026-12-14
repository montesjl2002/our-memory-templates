document.addEventListener("DOMContentLoaded", () => {

    // Our Memories edita solo lo que está entre las dos marcas (debe seguir siendo JSON válido).
    // om:config:start
    const CFG = {
        "sparkEmoji": "🤎",
        "soundEnabled": true,
        "musicVolume": 0.6,
        "giftDelayMs": 2200,
        "maxCardTiltDeg": 3
    };
    // om:config:end

    document.querySelector(".spark").textContent = CFG.sparkEmoji;

    // El HTML usa src (editable); aquí pasa a data-src para la carga perezosa.
    document.querySelectorAll(".film-card video").forEach(video => {
        const source = video.getAttribute("src");
        if (!source) return;
        video.dataset.src = source;
        video.removeAttribute("src");
        video.load();
    });

    // 1. Rotar aleatoriamente algunas tarjetas para el efecto collage
    //    y duplicar tarjetas (visualmente) para el scroll infinito.
    const columns = document.querySelectorAll(".film-column");

    columns.forEach(column => {
        const originalCards = Array.from(column.children)
            // omite el <template> y las tarjetas sin video
            .filter(el => el.matches(".film-card") && el.querySelector("video").dataset.src);

        originalCards.forEach(card => {
            if (Math.random() < 0.5) {
                const angle = ((Math.random() * 2 - 1) * CFG.maxCardTiltDeg).toFixed(2);
                card.style.transform = `rotate(${angle}deg)`;
            }
        });

        originalCards.forEach(card => {
            const clone = card.cloneNode(true);
            clone.removeAttribute("data-om-item");
            clone.querySelector("video").removeAttribute("data-om-video");
            column.appendChild(clone);
        });
    });

    // 2. Carga y descarga perezosa de video.
    //    Los <video> arrancan SIN src (solo data-src) para no saturar
    //    los decodificadores del navegador con 20+ videos duplicados.
    //    Se les asigna el src solo cuando están por entrar en pantalla,
    //    y se les quita cuando salen, liberando el decodificador.
    //
    //    videoStates guarda, por cada <video>:
    //      - loading: true mientras hay una carga en curso (evita que
    //        unloadVideo() la interrumpa a medias, que era la causa de
    //        que algunos videos quedaran en negro para siempre)
    //      - wantsVisible: si el video "debería" estar visible ahora
    //        mismo según el observer (se usa para reintentar tras error)
    const videos = document.querySelectorAll("video");
    const videoStates = new WeakMap();
    const unloadTimers = new WeakMap();

    function getState(video) {
        let state = videoStates.get(video);
        if (!state) {
            state = { loading: false, wantsVisible: false };
            videoStates.set(video, state);
        }
        return state;
    }

    function loadVideo(video) {
        const state = getState(video);
        state.wantsVisible = true;

        // ya cargado o cargando: no interrumpir
        if (video.src || state.loading) return;

        const source = video.dataset.src;
        if (!source) return;

        state.loading = true;
        video.src = source;
        video.load();

        const playPromise = video.play();
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    state.loading = false;
                })
                .catch(() => {
                    state.loading = false;
                    // si al terminar de intentar sigue siendo visible,
                    // reintenta (esto cubre abortos por scroll rápido)
                    if (state.wantsVisible) retryLoad(video);
                });
        } else {
            state.loading = false;
        }
    }

    function retryLoad(video) {
        const state = getState(video);
        // limpia el src roto para forzar una recarga limpia
        video.removeAttribute("src");
        video.load();
        setTimeout(() => {
            if (state.wantsVisible) loadVideo(video);
        }, 400);
    }

    function unloadVideo(video) {
        const state = getState(video);
        state.wantsVisible = false;

        // hay una carga en curso: no la cortes, unloadVideo() se
        // reintenta solo si sigue sin ser visible cuando termine
        if (state.loading) return;

        if (!video.src) return; // ya descargado
        video.pause();
        video.removeAttribute("src");
        video.load(); // fuerza al navegador a liberar el decodificador/memoria
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const video = entry.target;

            // cancela cualquier descarga pendiente si vuelve a aparecer
            clearTimeout(unloadTimers.get(video));

            if (entry.isIntersecting) {
                loadVideo(video);
            } else {
                // pequeño margen antes de descargar: evita cortar la
                // carga si el video sale y vuelve a entrar casi de
                // inmediato (común cerca del punto donde reinicia el loop)
                const timer = setTimeout(() => unloadVideo(video), 300);
                unloadTimers.set(video, timer);
            }
        });
    }, {
        root: null,
        rootMargin: "200px 0px", // arranca/descarga un poco antes de entrar/salir de pantalla
        threshold: 0
    });

    videos.forEach(video => {
        observer.observe(video);

        video.addEventListener("error", () => {
            console.warn("No se pudo cargar:", video.dataset.src || video.src);
            const state = getState(video);
            state.loading = false;
            if (state.wantsVisible) retryLoad(video);
        });
    });

    // 3. Sorpresa de cumpleaños: al tocar la foto, suben los 2 globos
    const birthdayFrame = document.getElementById("birthdayFrame");
    const birthdayHint = document.getElementById("birthdayHint");

    // 4. Regalito: aparece cuando termina la animación de los globos.
    //    Al tocarlo se abre una cartita con el mensaje.
    const giftBox = document.getElementById("giftBox");
    const letterModal = document.getElementById("letterModal");
    const letterClose = document.getElementById("letterClose");
    const letterBackdrop = document.getElementById("letterBackdrop");
    let giftTimeout = null;

    function showGift() {
        if (giftTimeout) clearTimeout(giftTimeout);
        if (giftBox) giftBox.classList.remove("show");
        giftTimeout = setTimeout(() => {
            if (giftBox) giftBox.classList.add("show");
        }, CFG.giftDelayMs);
    }

    function openLetter() {
        if (!letterModal) return;
        letterModal.classList.add("open");
        letterModal.setAttribute("aria-hidden", "false");
    }

    function closeLetter() {
        if (!letterModal) return;
        letterModal.classList.remove("open");
        letterModal.setAttribute("aria-hidden", "true");
    }

    if (giftBox) {
        giftBox.addEventListener("click", openLetter);
        giftBox.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") openLetter();
        });
    }

    if (letterClose) letterClose.addEventListener("click", closeLetter);
    if (letterBackdrop) letterBackdrop.addEventListener("click", closeLetter);

    // 5. Música de fondo.
    //    Los navegadores bloquean el autoplay con sonido, así que se
    //    intenta reproducir de inmediato y, si falla, se arranca en
    //    cuanto haya el primer toque en la pantalla. El botón permite
    //    silenciar/activar en cualquier momento.
    const bgMusic = document.getElementById("bgMusic");
    const musicToggle = document.getElementById("musicToggle");

    if (musicToggle && !CFG.soundEnabled) musicToggle.style.display = "none";

    if (CFG.soundEnabled && bgMusic && musicToggle) {
        bgMusic.volume = CFG.musicVolume;

        function updateToggleIcon() {
            musicToggle.textContent = bgMusic.paused ? "🔇" : "🔊";
            musicToggle.classList.toggle("muted", bgMusic.paused);
        }

        function tryPlay() {
            const playPromise = bgMusic.play();
            if (playPromise !== undefined) {
                playPromise.then(updateToggleIcon).catch(() => {
                    updateToggleIcon();
                });
            }
        }

        // Intento inicial: en algunos navegadores (sobre todo Android)
        // esto ya es suficiente para arrancar el audio sin ninguna
        // interacción previa.
        tryPlay();
        updateToggleIcon();

        // Fallback universal: si el navegador bloqueó el intento anterior
        // (muy común en iOS), la música arranca en el instante del primer
        // gesto del usuario, sea cual sea. Se escuchan varios tipos de
        // evento en fase de captura para no depender de que un elemento
        // en particular reciba el evento primero.
        const startOnFirstGesture = () => {
            if (!bgMusic.paused) return; // ya está sonando
            tryPlay();
        };
        ["pointerdown", "touchstart", "click", "keydown"].forEach(evt => {
            document.addEventListener(evt, startOnFirstGesture, { capture: true, passive: true });
        });

        musicToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            if (bgMusic.paused) {
                tryPlay();
            } else {
                bgMusic.pause();
                updateToggleIcon();
            }
        });
    }

    if (birthdayFrame) {
        const launchBalloons = () => {
            // quitar y volver a poner la clase permite relanzar la animación
            birthdayFrame.classList.remove("launched");
            void birthdayFrame.offsetWidth; // fuerza reflow para reiniciar los keyframes
            birthdayFrame.classList.add("launched");
            if (birthdayHint) birthdayHint.classList.add("hidden");
            showGift();
        };

        birthdayFrame.addEventListener("click", launchBalloons);
        birthdayFrame.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") launchBalloons();
        });
    }

});