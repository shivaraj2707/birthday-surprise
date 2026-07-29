/* ==========================================================================
   HAPPY BIRTHDAY BESTIE - INTERACTIVE JAVASCRIPT ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- DEFAULT STATE & LOCAL STORAGE ---
    const defaultData = {
        bestieName: "Bestie",
        senderName: "Your Best Friend",
        customWish: "To the one who brings infinite joy, crazy laughter, and unconditional support into my life—may your birthday be as magical, bright, and extraordinary as you are!",
        photo1: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=600&q=80",
        photo2: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80",
        photo3: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80"
    };

    let appData = JSON.parse(localStorage.getItem('hbd_bestie_data')) || defaultData;

    // --- DOM ELEMENTS ---
    const giftBoxBtn = document.getElementById('giftBoxBtn');
    const startExperienceBtn = document.getElementById('startExperienceBtn');
    const screenUnlock = document.getElementById('screenUnlock');
    const mainContainer = document.getElementById('mainContainer');
    
    // Customization elements
    const bestieNameElements = document.querySelectorAll('.bestie-name-text');
    const senderNameText = document.getElementById('senderNameText');
    const heroCustomWish = document.getElementById('heroCustomWish');
    const imgDisplay1 = document.getElementById('imgDisplay1');
    const imgDisplay2 = document.getElementById('imgDisplay2');
    const imgDisplay3 = document.getElementById('imgDisplay3');

    // Settings Modal elements
    const openSettingsBtn = document.getElementById('openSettingsBtn');
    const closeSettingsBtn = document.getElementById('closeSettingsBtn');
    const settingsModal = document.getElementById('settingsModal');
    const saveSettingsBtn = document.getElementById('saveSettingsBtn');
    const resetDefaultsBtn = document.getElementById('resetDefaultsBtn');
    
    const inputBestieName = document.getElementById('inputBestieName');
    const inputSenderName = document.getElementById('inputSenderName');
    const inputCustomWish = document.getElementById('inputCustomWish');
    const photoUrl1 = document.getElementById('photoUrl1');
    const photoUrl2 = document.getElementById('photoUrl2');
    const photoUrl3 = document.getElementById('photoUrl3');

    // Cake & Candle elements
    const candleWrappers = document.querySelectorAll('.candle-wrapper');
    const wishStatusText = document.getElementById('wishStatusText');
    let candlesExtinguished = 0;

    // Slot Machine elements
    const slotDisplayBox = document.getElementById('slotDisplayBox');
    const slotText = document.getElementById('slotText');
    const spinSlotBtn = document.getElementById('spinSlotBtn');

    // Audio synth
    const audioToggleBtn = document.getElementById('audioToggleBtn');
    const triggerConfettiBtn = document.getElementById('triggerConfettiBtn');

    // --- RENDER CURRENT DATA ---
    function renderAppData() {
        bestieNameElements.forEach(el => el.textContent = appData.bestieName || "Bestie");
        if (senderNameText) senderNameText.textContent = appData.senderName || "Your Friend";
        if (heroCustomWish) heroCustomWish.textContent = appData.customWish;
        
        if (imgDisplay1 && appData.photo1) imgDisplay1.src = appData.photo1;
        if (imgDisplay2 && appData.photo2) imgDisplay2.src = appData.photo2;
        if (imgDisplay3 && appData.photo3) imgDisplay3.src = appData.photo3;
    }
    renderAppData();

    // --- SCREEN TRANSITION & ENTRANCE ---
    function openSurprise() {
        giftBoxBtn.classList.add('open');
        fireworksBurst();
        playHappyBirthdaySynth();

        setTimeout(() => {
            screenUnlock.classList.remove('active');
            setTimeout(() => {
                screenUnlock.classList.add('hidden');
                mainContainer.classList.remove('hidden');
                triggerFullConfettiCelebration();
            }, 600);
        }, 800);
    }

    giftBoxBtn.addEventListener('click', openSurprise);
    startExperienceBtn.addEventListener('click', openSurprise);

    // --- CANDLE BLOWOUT LOGIC ---
    candleWrappers.forEach(wrapper => {
        wrapper.addEventListener('click', () => {
            const flame = wrapper.querySelector('.flame');
            if (!flame.classList.contains('extinguished')) {
                flame.classList.add('extinguished');
                candlesExtinguished++;
                
                // Mini burst
                confetti({
                    particleCount: 30,
                    spread: 60,
                    origin: { y: 0.6 }
                });

                if (candlesExtinguished === candleWrappers.length) {
                    wishStatusText.innerHTML = "🎉 WISH GRANTED! All candles blown out! May all your dreams come true! ❤️✨";
                    wishStatusText.style.borderColor = "var(--primary-pink)";
                    wishStatusText.style.background = "rgba(255, 71, 126, 0.15)";
                    triggerFullConfettiCelebration();
                } else {
                    wishStatusText.textContent = `✨ ${candleWrappers.length - candlesExtinguished} candle(s) left! Keep making wishes!`;
                }
            }
        });
    });

    // --- 3D FLIP CARDS INTERACTION ---
    const flipCards = document.querySelectorAll('.flip-card');
    flipCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });

    // --- SLOT MACHINE / REASON GENERATOR ---
    const bestieReasons = [
        "👑 You have the absolute best laugh in the world!",
        "🍕 You never judge my weird late-night snack choices!",
        "💡 You give the most honest and life-saving advice.",
        "🚀 You are always ready for spontaneous adventures!",
        "💖 You make everyone around you feel valued & loved.",
        "✨ You have a heart of pure gold.",
        "🎁 Being your best friend is genuinely the greatest gift!"
    ];

    let isSpinning = false;
    spinSlotBtn.addEventListener('click', () => {
        if (isSpinning) return;
        isSpinning = true;

        let counter = 0;
        const interval = setInterval(() => {
            slotText.style.opacity = '0.4';
            slotText.textContent = bestieReasons[Math.floor(Math.random() * bestieReasons.length)];
            counter++;
            if (counter > 10) {
                clearInterval(interval);
                slotText.style.opacity = '1';
                slotText.textContent = bestieReasons[Math.floor(Math.random() * bestieReasons.length)];
                isSpinning = false;
                confetti({ particleCount: 25, spread: 50, origin: { y: 0.7 } });
            }
        }, 100);
    });

    // --- CONFETTI SYSTEM ---
    function triggerFullConfettiCelebration() {
        const duration = 3 * 1000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 }
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 }
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        })();
    }

    if (triggerConfettiBtn) {
        triggerConfettiBtn.addEventListener('click', triggerFullConfettiCelebration);
    }

    // --- BACKGROUND CANVAS (STARS & FLOATING SPARKLES) ---
    const canvas = document.getElementById('bgCanvas');
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles = [];
    for (let i = 0; i < 60; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2.5 + 1,
            speedY: Math.random() * 0.5 + 0.2,
            opacity: Math.random() * 0.7 + 0.3,
            pulseSpeed: Math.random() * 0.02 + 0.01
        });
    }

    function fireworksBurst() {
        confetti({
            particleCount: 100,
            spread: 100,
            origin: { y: 0.4 }
        });
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.y -= p.speedY;
            if (p.y < 0) p.y = canvas.height;

            p.opacity += p.pulseSpeed;
            if (p.opacity > 0.9 || p.opacity < 0.2) p.pulseSpeed = -p.pulseSpeed;

            ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // --- WEB AUDIO API SYNTH (PROGRAMMATIC HAPPY BIRTHDAY TUNE) ---
    let audioCtx = null;
    let isPlayingAudio = false;

    const notes = [
        { note: 264, duration: 0.4 }, { note: 264, duration: 0.4 }, { note: 297, duration: 0.8 }, { note: 264, duration: 0.8 }, { note: 352, duration: 0.8 }, { note: 330, duration: 1.2 },
        { note: 264, duration: 0.4 }, { note: 264, duration: 0.4 }, { note: 297, duration: 0.8 }, { note: 264, duration: 0.8 }, { note: 396, duration: 0.8 }, { note: 352, duration: 1.2 },
        { note: 264, duration: 0.4 }, { note: 264, duration: 0.4 }, { note: 528, duration: 0.8 }, { note: 440, duration: 0.8 }, { note: 352, duration: 0.8 }, { note: 330, duration: 0.8 }, { note: 297, duration: 0.8 },
        { note: 466, duration: 0.4 }, { note: 466, duration: 0.4 }, { note: 440, duration: 0.8 }, { note: 352, duration: 0.8 }, { note: 396, duration: 0.8 }, { note: 352, duration: 1.2 }
    ];

    function playHappyBirthdaySynth() {
        if (isPlayingAudio) return;
        try {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            isPlayingAudio = true;
            audioToggleBtn.classList.add('playing');
            audioToggleBtn.querySelector('.audio-text').textContent = "Playing Melody 🎵";

            let currentTime = audioCtx.currentTime;
            notes.forEach(item => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();

                osc.type = 'triangle';
                osc.frequency.value = item.note;

                gain.gain.setValueAtTime(0.15, currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, currentTime + item.duration - 0.05);

                osc.connect(gain);
                gain.connect(audioCtx.destination);

                osc.start(currentTime);
                osc.stop(currentTime + item.duration);

                currentTime += item.duration;
            });

            setTimeout(() => {
                isPlayingAudio = false;
                audioToggleBtn.classList.remove('playing');
                audioToggleBtn.querySelector('.audio-text').textContent = "Play Melody";
            }, currentTime * 1000 - audioCtx.currentTime * 1000);

        } catch (e) {
            console.log("Audio Context initialization skipped.");
        }
    }

    audioToggleBtn.addEventListener('click', () => {
        if (isPlayingAudio) return;
        playHappyBirthdaySynth();
    });

    // --- SETTINGS MODAL CUSTOMIZATION ---
    openSettingsBtn.addEventListener('click', () => {
        inputBestieName.value = appData.bestieName || '';
        inputSenderName.value = appData.senderName || '';
        inputCustomWish.value = appData.customWish || '';
        photoUrl1.value = appData.photo1 || '';
        photoUrl2.value = appData.photo2 || '';
        photoUrl3.value = appData.photo3 || '';

        settingsModal.classList.add('active');
    });

    closeSettingsBtn.addEventListener('click', () => {
        settingsModal.classList.remove('active');
    });

    saveSettingsBtn.addEventListener('click', () => {
        appData.bestieName = inputBestieName.value.trim() || "Bestie";
        appData.senderName = inputSenderName.value.trim() || "Your Best Friend";
        appData.customWish = inputCustomWish.value.trim() || defaultData.customWish;
        appData.photo1 = photoUrl1.value.trim() || defaultData.photo1;
        appData.photo2 = photoUrl2.value.trim() || defaultData.photo2;
        appData.photo3 = photoUrl3.value.trim() || defaultData.photo3;

        localStorage.setItem('hbd_bestie_data', JSON.stringify(appData));
        renderAppData();
        settingsModal.classList.remove('active');
        confetti({ particleCount: 40, spread: 70, origin: { y: 0.5 } });
    });

    resetDefaultsBtn.addEventListener('click', () => {
        appData = { ...defaultData };
        localStorage.removeItem('hbd_bestie_data');
        renderAppData();
        settingsModal.classList.remove('active');
    });

});
