// Función para mostrar secciones con efectos espaciales avanzados
function showSection(sectionId) {
    const sections = document.querySelectorAll('.space-section');
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');

    // Efecto de sonido simulado avanzado
    playSound('whoosh');
    // Crear ondas de choque
    createShockwave(document.getElementById(sectionId));
}

// Función para simular sonidos avanzados
function playSound(sound) {
    console.log(`Playing advanced ${sound} sound with 3D audio simulation!`);
    // Simular vibración del dispositivo si es posible
    if (navigator.vibrate) {
        navigator.vibrate(100);
    }
}

// Función para crear ondas de choque
function createShockwave(element) {
    const shockwave = document.createElement('div');
    shockwave.style.position = 'absolute';
    shockwave.style.top = '50%';
    shockwave.style.left = '50%';
    shockwave.style.width = '0px';
    shockwave.style.height = '0px';
    shockwave.style.border = '2px solid #00ffff';
    shockwave.style.borderRadius = '50%';
    shockwave.style.transform = 'translate(-50%, -50%)';
    shockwave.style.animation = 'shockwave 1s ease-out forwards';
    element.style.position = 'relative';
    element.appendChild(shockwave);
    setTimeout(() => element.removeChild(shockwave), 1000);
}

// Lanzar cohete con física avanzada
function launchRocket() {
    const rocket = document.getElementById('rocket-launch');
    rocket.classList.add('launched');
    playSound('rocket');
    // Simular trayectoria parabólica
    simulateParabolicTrajectory(rocket);
    setTimeout(() => rocket.classList.remove('launched'), 3000);
}

// Simulación de trayectoria parabólica
function simulateParabolicTrajectory(element) {
    let t = 0;
    const interval = setInterval(() => {
        t += 0.1;
        const x = 100 * t;
        const y = -50 * t * t + 100 * t;
        element.style.transform = `translate(${x}px, ${-y}px) rotate(${45 + t * 10}deg)`;
        if (t > 2) clearInterval(interval);
    }, 50);
}

// Animación de célula con magia cuántica
function animateCell() {
    const cell = document.getElementById('cell-animation');
    cell.classList.toggle('grown');
    playSound('magic');
    // Crear partículas cuánticas
    createQuantumParticles(cell, '#00ff00', 20);
    // Simular división celular
    simulateCellDivision(cell);
}

// Función para crear partículas cuánticas
function createQuantumParticles(element, color, count) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.backgroundColor = color;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 2 + 's';
        element.appendChild(particle);
        setTimeout(() => element.removeChild(particle), 3000);
    }
}

// Simulación de división celular
function simulateCellDivision(cell) {
    const clone = cell.cloneNode(true);
    clone.style.position = 'absolute';
    clone.style.left = '50%';
    clone.style.top = '50%';
    clone.style.transform = 'translate(-50%, -50%) scale(0.5)';
    clone.style.opacity = '0.7';
    cell.parentNode.appendChild(clone);
    setTimeout(() => {
        clone.style.transform = 'translate(-100%, -50%) scale(1)';
        cell.style.transform = 'translate(0%, -50%) scale(1)';
    }, 500);
    setTimeout(() => cell.parentNode.removeChild(clone), 2000);
}

// Crecimiento de planta con simulación de fotosíntesis
function growPlant() {
    const plant = document.getElementById('plant-growth');
    plant.classList.toggle('grown');
    playSound('grow');
    createQuantumParticles(plant, '#32CD32', 15);
    // Simular fotosíntesis
    simulatePhotosynthesis(plant);
}

// Simulación de fotosíntesis
function simulatePhotosynthesis(plant) {
    const sun = document.createElement('div');
    sun.style.position = 'absolute';
    sun.style.top = '-50px';
    sun.style.left = '50%';
    sun.style.transform = 'translateX(-50%)';
    sun.style.width = '30px';
    sun.style.height = '30px';
    sun.style.background = 'radial-gradient(circle, #ffd700, #ff4500)';
    sun.style.borderRadius = '50%';
    sun.style.animation = 'sunGlow 2s ease-in-out infinite alternate';
    plant.appendChild(sun);
    setTimeout(() => plant.removeChild(sun), 3000);
}

// Drag and drop para plantas con física avanzada
const draggables = document.querySelectorAll('.draggable');
const dropZones = document.querySelectorAll('.drop-zone');

draggables.forEach(draggable => {
    draggable.addEventListener('dragstart', (e) => {
        draggable.classList.add('dragging');
        playSound('drag');
        // Crear rastro de arrastre
        createDragTrail(e, draggable);
    });

    draggable.addEventListener('dragend', () => {
        draggable.classList.remove('dragging');
    });
});

// Función para crear rastro de arrastre
function createDragTrail(e, element) {
    const trail = document.createElement('div');
    trail.style.position = 'fixed';
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
    trail.style.width = '10px';
    trail.style.height = '10px';
    trail.style.backgroundColor = '#ffd700';
    trail.style.borderRadius = '50%';
    trail.style.pointerEvents = 'none';
    trail.style.animation = 'trailFade 0.5s ease-out forwards';
    document.body.appendChild(trail);
    setTimeout(() => document.body.removeChild(trail), 500);
}

dropZones.forEach(zone => {
    zone.addEventListener('dragover', e => {
        e.preventDefault();
        zone.classList.add('hovered');
        // Efecto magnético
        applyMagneticEffect(zone, e);
    });

    zone.addEventListener('dragleave', () => {
        zone.classList.remove('hovered');
    });

    zone.addEventListener('drop', e => {
        e.preventDefault();
        zone.classList.remove('hovered');
        const dragged = document.querySelector('.dragging');
        const targetText = dragged.textContent.toLowerCase().replace('🌿 ', '').replace('🌱 ', '').replace('🍃 ', '');
        if (dragged && zone.id === targetText + '-zone') {
            zone.textContent = dragged.textContent;
            dragged.style.display = 'none';
            playSound('success');
            createQuantumParticles(zone, '#ffd700', 25);
            // Celebración con confeti
            createConfetti(zone);
            alert('¡Estelar! ' + dragged.textContent + ' colocada correctamente. ¡Eres un maestro galáctico!');
        } else {
            playSound('error');
            // Efecto de error
            createErrorEffect(zone);
            alert('¡Ups! Inténtalo de nuevo, explorador espacial.');
        }
    });
});

// Función para aplicar efecto magnético
function applyMagneticEffect(zone, e) {
    const rect = zone.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = centerX - e.clientX;
    const deltaY = centerY - e.clientY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    if (distance < 100) {
        zone.style.transform = `scale(${1 + (100 - distance) / 100}) rotateX(5deg)`;
    }
}

// Función para crear confeti
function createConfetti(element) {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '5px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.animation = `confettiFall ${Math.random() * 2 + 1}s ease-out forwards`;
        element.appendChild(confetti);
        setTimeout(() => element.removeChild(confetti), 3000);
    }
}

// Función para crear efecto de error
function createErrorEffect(element) {
    element.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => element.style.animation = '', 500);
}

// Mostrar animal aleatorio con IA simulada
function showAnimal() {
    const animals = [
        { name: 'León', emoji: '🦁', fact: '¡El rey de la selva!', habitat: 'Sabana africana' },
        { name: 'Elefante', emoji: '🐘', fact: '¡Nunca olvida!', habitat: 'Selvas y sabanas' },
        { name: 'Tigre', emoji: '🐯', fact: '¡Rayas únicas!', habitat: 'Selvas asiáticas' },
        { name: 'Jirafa', emoji: '🦒', fact: '¡Cuello largo!', habitat: 'Sabana africana' },
        { name: 'Mono', emoji: '🐵', fact: '¡Muy juguetón!', habitat: 'Selvas tropicales' }
    ];
    const randomAnimal = animals[Math.floor(Math.random() * animals.length)];
    document.getElementById('animal-display').innerHTML = `
        <div style="animation: bounceIn 0.5s ease-out, hologram 2s ease-in-out infinite alternate;">
            <p style="font-size: 3em; filter: drop-shadow(0 0 10px #00ffff);">${randomAnimal.emoji}</p>
            <p>¡Mira un ${randomAnimal.name}!</p>
            <p>${randomAnimal.fact}</p>
            <p style="font-size: 0.8em; color: #87CEEB;">Hábitat: ${randomAnimal.habitat}</p>
        </div>
    `;
    playSound('animal');
    // Simular escaneo holográfico
    simulateHologramScan(document.getElementById('animal-display'));
}

// Simulación de escaneo holográfico
function simulateHologramScan(element) {
    const scanLine = document.createElement('div');
    scanLine.style.position = 'absolute';
    scanLine.style.top = '0';
    scanLine.style.left = '0';
    scanLine.style.width = '100%';
    scanLine.style.height = '2px';
    scanLine.style.background = 'linear-gradient(90deg, transparent, #00ffff, transparent)';
    scanLine.style.animation = 'scan 1s ease-in-out';
    element.style.position = 'relative';
    element.appendChild(scanLine);
    setTimeout(() => element.removeChild(scanLine), 1000);
}

// Latido del corazón con electrocardiograma simulado
function heartbeat() {
    const heart = document.getElementById('heart-beat');
    heart.classList.add('beating');
    playSound('heartbeat');
    createQuantumParticles(heart, '#ff69b4', 20);
    // Simular ECG
    simulateECG(heart);
    setTimeout(() => heart.classList.remove('beating'), 5000);
}

// Simulación de electrocardiograma
function simulateECG(element) {
    const ecg = document.createElement('div');
    ecg.style.position = 'absolute';
    ecg.style.bottom = '-50px';
    ecg.style.left = '0';
    ecg.style.width = '100%';
    ecg.style.height = '40px';
    ecg.style.background = 'rgba(0,0,0,0.8)';
    ecg.style.border = '1px solid #00ffff';
    ecg.innerHTML = '<canvas id="ecg-canvas" width="200" height="40"></canvas>';
    element.parentNode.appendChild(ecg);

    const canvas = document.getElementById('ecg-canvas');
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#00ff00';
    ctx.lineWidth = 2;
    ctx.beginPath();
    let x = 0;
    const interval = setInterval(() => {
        const y = 20 + Math.sin(x / 10) * 10 + (x % 50 === 0 ? 15 : 0);
        ctx.lineTo(x, y);
        ctx.stroke();
        x += 2;
        if (x > 200) {
            ctx.clearRect(0, 0, 200, 40);
            ctx.beginPath();
            x = 0;
        }
    }, 50);

    setTimeout(() => {
        clearInterval(interval);
        element.parentNode.removeChild(ecg);
    }, 5000);
}

// Función para crear vida artificial
function createLife() {
    const container = document.getElementById('life-creation');
    container.innerHTML = '';
    // Simular evolución de vida simple con interacción
    const stages = ['🦠', '🧬', '🦠🦠', '🦠🦠🦠', '🦠🦠🦠🦠'];
    let stage = 0;
    const interval = setInterval(() => {
        container.innerHTML = `
            <div style="font-size: 3em; animation: evolve 0.5s ease-out;">${stages[stage]}</div>
            <button onclick="accelerateEvolution()" style="margin-top: 10px;">¡Acelerar evolución!</button>
        `;
        stage++;
        if (stage >= stages.length) {
            clearInterval(interval);
            container.innerHTML = '<div style="font-size: 2em; color: #00ff00;">¡Vida creada exitosamente! 🌟</div>';
            createQuantumParticles(container, '#00ff00', 30);
        }
    }, 1000);
    playSound('creation');
}

// Función para acelerar evolución
function accelerateEvolution() {
    // Acelerar el intervalo
    clearInterval(window.evolutionInterval);
    window.evolutionInterval = setInterval(() => {
        // Lógica acelerada
    }, 500);
}

// Función para evolucionar especies
function evolveSpecies() {
    const container = document.getElementById('evolution-sim');
    container.innerHTML = '';
    // Simular evolución con interacción
    const evolution = ['🦎', '🦕', '🦖', '🐦', '🦅'];
    let stage = 0;
    const interval = setInterval(() => {
        container.innerHTML = `
            <div style="font-size: 3em; animation: evolve 0.5s ease-out;">${evolution[stage]}</div>
            <button onclick="mutateSpecies()" style="margin-top: 10px;">¡Mutar especie!</button>
        `;
        stage++;
        if (stage >= evolution.length) {
            clearInterval(interval);
            container.innerHTML = '<div style="font-size: 2em; color: #ffd700;">¡Evolución completada! 🏆</div>';
            createQuantumParticles(container, '#ffd700', 30);
        }
    }, 1500);
    playSound('evolution');
}

// Función para mutar especie
function mutateSpecies() {
    const mutations = ['🦎🔥', '🦕💎', '🦖⚡', '🐦🌈', '🦅🦄'];
    const randomMutation = mutations[Math.floor(Math.random() * mutations.length)];
    document.getElementById('evolution-sim').innerHTML = `
        <div style="font-size: 3em; animation: evolve 0.5s ease-out;">${randomMutation}</div>
        <p>¡Mutación especial!</p>
    `;
    createQuantumParticles(document.getElementById('evolution-sim'), '#ff69b4', 20);
}

// Inicializar con efectos avanzados
document.addEventListener('DOMContentLoaded', () => {
    showSection('intro');
    // Inicializar canvas de fondo
    initBackgroundCanvas();
    // Simular gravedad en elementos flotantes
    applyGravityToElements();
    // Inicializar navegación por teclado
    initKeyboardNavigation();
    // Inicializar Google Sign-In
    initGoogleSignIn();
});

// Función para inicializar Google Sign-In
function initGoogleSignIn() {
    // Inicializar Google Sign-In
    google.accounts.id.initialize({
        client_id: 'YOUR_GOOGLE_CLIENT_ID_HERE', // Reemplaza con tu Client ID real de Google
        callback: handleCredentialResponse
    });

    // Renderizar el botón de Google Sign-In
    google.accounts.id.renderButton(
        document.getElementById('g_id_onload'),
        {
            theme: 'outline',
            size: 'medium',
            text: 'signin_with',
            shape: 'rectangular'
        }
    );

    // Verificar si hay un usuario guardado en localStorage
    const savedUser = localStorage.getItem('biologyUser');
    if (savedUser) {
        const userData = JSON.parse(savedUser);
        document.getElementById('user-name').textContent = userData.name;
        document.getElementById('user-avatar').src = userData.picture;
        document.getElementById('login-container').querySelector('.g_id_signin').style.display = 'none';
        document.getElementById('user-info').style.display = 'flex';
    }
}

// Función para decodificar JWT
function decodeJwtResponse(token) {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
}

// Función para manejar la respuesta de credenciales de Google
function handleCredentialResponse(response) {
    try {
        // Decodificar el JWT
        const userData = decodeJwtResponse(response.credential);

        // Extraer datos relevantes
        const userInfo = {
            name: userData.name || userData.given_name + ' ' + userData.family_name,
            picture: userData.picture,
            email: userData.email,
            sub: userData.sub // ID único de Google
        };

        // Guardar en localStorage
        localStorage.setItem('biologyUser', JSON.stringify(userInfo));

        // Actualizar UI
        document.getElementById('user-name').textContent = userInfo.name;
        document.getElementById('user-avatar').src = userInfo.picture;
        document.getElementById('login-container').querySelector('.g_id_signin').style.display = 'none';
        document.getElementById('user-info').style.display = 'flex';

        console.log('Usuario autenticado con Google:', userInfo);
        playSound('login');
        createQuantumParticles(document.body, '#00ff00', 30);

        // Mostrar mensaje de bienvenida
        alert(`¡Bienvenido ${userInfo.name}! Has iniciado sesión exitosamente.`);
    } catch (error) {
        console.error('Error al procesar la autenticación de Google:', error);
        alert('Hubo un error al iniciar sesión. Por favor, inténtalo de nuevo.');
    }
}

// Función para cerrar sesión
function handleLogout() {
    // Limpiar localStorage
    localStorage.removeItem('biologyUser');

    // Actualizar UI
    document.getElementById('user-name').textContent = '';
    document.getElementById('user-avatar').src = '';
    document.getElementById('user-info').style.display = 'none';
    document.getElementById('login-container').querySelector('.g_id_signin').style.display = 'block';

    console.log('Usuario cerró sesión');
    playSound('logout');
    createQuantumParticles(document.body, '#ff69b4', 20);

    // Mostrar mensaje de despedida
    alert('¡Hasta luego! Gracias por explorar el universo de la biología.');
}

// Función para inicializar navegación por teclado
function initKeyboardNavigation() {
    // Navegación por teclado para botones principales
    document.addEventListener('keydown', handleGlobalKeydown);

    // Navegación específica para modales
    document.addEventListener('keydown', handleModalKeydown);

    // Navegación para juegos
    document.addEventListener('keydown', handleGameKeydown);
}

// Función para manejar teclas globales
function handleGlobalKeydown(event) {
    // Escape para cerrar modales
    if (event.key === 'Escape') {
        closeModal();
        closeDefinitionModal();
        closeVideoModal();
        return;
    }

    // Tab para navegación por teclado
    if (event.key === 'Tab') {
        // Asegurar que los elementos interactivos sean enfocables
        const focusableElements = document.querySelectorAll('button, [tabindex="0"], input, select, textarea');
        focusableElements.forEach(element => {
            if (!element.hasAttribute('tabindex')) {
                element.setAttribute('tabindex', '0');
            }
        });
    }

    // Enter o Space para activar elementos enfocados
    if (event.key === 'Enter' || event.key === ' ') {
        const focusedElement = document.activeElement;
        if (focusedElement && (focusedElement.tagName === 'BUTTON' || focusedElement.onclick || focusedElement.getAttribute('role') === 'button')) {
            event.preventDefault();
            focusedElement.click();
        }
    }
}

// Función para manejar teclas en modales
function handleModalKeydown(event) {
    const modals = document.querySelectorAll('.modal[style*="display: block"]');
    if (modals.length === 0) return;

    // Escape ya está manejado globalmente
    // Agregar navegación con flechas si es necesario
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        // Implementar navegación entre elementos del modal si aplica
        const focusableInModal = modals[0].querySelectorAll('button, [tabindex="0"]');
        if (focusableInModal.length > 1) {
            event.preventDefault();
            const currentIndex = Array.from(focusableInModal).indexOf(document.activeElement);
            let nextIndex;
            if (event.key === 'ArrowRight') {
                nextIndex = (currentIndex + 1) % focusableInModal.length;
            } else {
                nextIndex = (currentIndex - 1 + focusableInModal.length) % focusableInModal.length;
            }
            focusableInModal[nextIndex].focus();
        }
    }
}

// Función para manejar teclas en juegos
function handleGameKeydown(event) {
    // Solo manejar si estamos en una sección de juego
    const activeSection = document.querySelector('.space-section.active');
    if (!activeSection) return;

    const sectionId = activeSection.id;

    // Juegos que usan flechas
    if (['game', 'intro', 'cells', 'plants', 'animals', 'lab'].includes(sectionId)) {
        // Las funciones de juego ya manejan las teclas, pero podemos agregar confirmaciones
        if (event.key === 'Enter' && sectionId === 'game') {
            // Iniciar aventura si no está iniciada
            if (!window.gameRunning) {
                startBiologyAdventure();
            }
        }
    }

    // Trivia game
    if (sectionId === 'game' && event.key >= '1' && event.key <= '4') {
        // Seleccionar opción en trivia
        const options = document.querySelectorAll('#trivia-options button');
        if (options.length >= parseInt(event.key)) {
            event.preventDefault();
            options[parseInt(event.key) - 1].click();
        }
    }
}

// Función para mejorar accesibilidad de elementos interactivos
function enhanceAccessibility() {
    // Agregar roles ARIA donde sea necesario
    const interactiveElements = document.querySelectorAll('.gallery-item, .glossary-term, .stage, .animal-item, .habitat-zone, .chemical, .body-part');
    interactiveElements.forEach(element => {
        if (!element.hasAttribute('role')) {
            element.setAttribute('role', 'button');
        }
        if (!element.hasAttribute('tabindex')) {
            element.setAttribute('tabindex', '0');
        }
        // Agregar eventos de teclado
        element.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // Agregar labels descriptivos
    const buttons = document.querySelectorAll('button:not([aria-label])');
    buttons.forEach(button => {
        const text = button.textContent.trim();
        if (text && !button.hasAttribute('aria-label')) {
            button.setAttribute('aria-label', text);
        }
    });
}

// Llamar a la función de accesibilidad después de cargar
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(enhanceAccessibility, 1000); // Dar tiempo a que se carguen los elementos dinámicos
});

// Función para inicializar canvas de fondo
function initBackgroundCanvas() {
    const canvas = document.createElement('canvas');
    canvas.id = 'bg-canvas';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Simular estrellas animadas
    const stars = [];
    for (let i = 0; i < 100; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2,
            speed: Math.random() * 0.5
        });
    }

    function animateStars() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#ffffff';
        stars.forEach(star => {
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fill();
            star.y += star.speed;
            if (star.y > canvas.height) star.y = 0;
        });
        requestAnimationFrame(animateStars);
    }
    animateStars();
}

// Función para aplicar gravedad a elementos flotantes
function applyGravityToElements() {
    const floatingElements = document.querySelectorAll('.floating-header, .planet-btn, .space-section');
    floatingElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.animationPlayState = 'paused';
        });
        element.addEventListener('mouseleave', () => {
            element.style.animationPlayState = 'running';
        });
    });
}

// Función para iniciar el juego de exploración espacial mejorado
function startIntroGame() {
    const gameContainer = document.getElementById('intro-game');
    let level = 1;
    let score = 0;
    let combo = 0;
    let multiplier = 1;
    let timeLeft = 60; // 60 seconds per level
    let powerUps = { speed: false, shield: false };
    let gameRunning = true;

    function initLevel() {
        gameContainer.innerHTML = `
            <canvas id="space-canvas" width="600" height="400" style="border: 2px solid #00ffff; background: #000033;"></canvas>
            <div id="intro-level">Nivel: ${level}</div>
            <div id="intro-score">Puntuación: ${score}</div>
            <div id="intro-combo">Combo: ${combo}</div>
            <div id="intro-timer">Tiempo: ${timeLeft}s</div>
            <div id="intro-powerups">Power-ups: ${powerUps.speed ? '🚀' : ''} ${powerUps.shield ? '🛡️' : ''}</div>
            <div id="intro-instructions">Usa las flechas para mover la nave. Recolecta 🧬 para aprender biología. ¡Encuentra power-ups galácticos!</div>
        `;
        const canvas = document.getElementById('space-canvas');
        const ctx = canvas.getContext('2d');
        let ship = { x: 300, y: 350, width: 20, height: 20, speed: 5 };
        let stars = [];
        let powerUpItems = [];
        let lastCollectTime = Date.now();

        // Generate stars based on level
        for (let i = 0; i < 5 + level; i++) {
            stars.push({ x: Math.random() * 550, y: Math.random() * 350, collected: false, type: 'bio' });
        }

        // Add power-ups randomly
        if (Math.random() < 0.3) {
            powerUpItems.push({ x: Math.random() * 550, y: Math.random() * 350, type: 'speed' });
        }
        if (Math.random() < 0.2) {
            powerUpItems.push({ x: Math.random() * 550, y: Math.random() * 350, type: 'shield' });
        }

        let keys = {};
        document.addEventListener('keydown', (e) => keys[e.key] = true);
        document.addEventListener('keyup', (e) => keys[e.key] = false);

        const timerInterval = setInterval(() => {
            timeLeft--;
            document.getElementById('intro-timer').textContent = `Tiempo: ${timeLeft}s`;
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                gameOver();
            }
        }, 1000);

        function gameLoop() {
            if (!gameRunning) return;

            // Move ship
            let moveSpeed = ship.speed * (powerUps.speed ? 2 : 1);
            if (keys['ArrowLeft'] && ship.x > 0) ship.x -= moveSpeed;
            if (keys['ArrowRight'] && ship.x < 580) ship.x += moveSpeed;
            if (keys['ArrowUp'] && ship.y > 0) ship.y -= moveSpeed;
            if (keys['ArrowDown'] && ship.y < 380) ship.y += moveSpeed;

            // Draw
            ctx.clearRect(0, 0, 600, 400);
            ctx.fillStyle = powerUps.shield ? '#00ffff' : '#ff6b6b';
            ctx.fillRect(ship.x, ship.y, ship.width, ship.height);

            // Draw stars
            stars.forEach((star, index) => {
                if (!star.collected) {
                    ctx.font = '20px Arial';
                    ctx.fillStyle = '#ffd700';
                    ctx.fillText('🧬', star.x, star.y);
                    if (Math.abs(ship.x - star.x) < 20 && Math.abs(ship.y - star.y) < 20) {
                        star.collected = true;
                        collectStar(star);
                    }
                }
            });

            // Draw power-ups
            powerUpItems.forEach((pu, index) => {
                if (pu.type === 'speed') ctx.fillText('🚀', pu.x, pu.y);
                else if (pu.type === 'shield') ctx.fillText('🛡️', pu.x, pu.y);
                if (Math.abs(ship.x - pu.x) < 20 && Math.abs(ship.y - pu.y) < 20) {
                    collectPowerUp(pu);
                    powerUpItems.splice(index, 1);
                }
            });

            requestAnimationFrame(gameLoop);
        }

        function collectStar(star) {
            const now = Date.now();
            if (now - lastCollectTime < 2000) {
                combo++;
            } else {
                combo = 1;
            }
            lastCollectTime = now;
            let points = 10 * multiplier * combo;
            score += points;
            document.getElementById('intro-score').textContent = `Puntuación: ${score}`;
            document.getElementById('intro-combo').textContent = `Combo: ${combo}`;
            playSound('collect');
            createQuantumParticles(gameContainer, '#ffd700', 10);

            // Check if level complete
            if (stars.every(s => s.collected)) {
                level++;
                timeLeft = 60;
                clearInterval(timerInterval);
                setTimeout(() => {
                    alert(`¡Nivel ${level-1} completado! ¡Prepárate para el siguiente!`);
                    initLevel();
                }, 1000);
            }

            // Show biology fact
            showBiologyFact();
        }

        function collectPowerUp(pu) {
            if (pu.type === 'speed') {
                powerUps.speed = true;
                setTimeout(() => powerUps.speed = false, 10000);
            } else if (pu.type === 'shield') {
                powerUps.shield = true;
                setTimeout(() => powerUps.shield = false, 15000);
            }
            document.getElementById('intro-powerups').innerHTML = `Power-ups: ${powerUps.speed ? '🚀' : ''} ${powerUps.shield ? '🛡️' : ''}`;
            playSound('powerup');
            createQuantumParticles(gameContainer, '#ff69b4', 15);
        }

        function showBiologyFact() {
            const facts = [
                "¿Sabías que las células son como ciudades diminutas?",
                "La biología estudia la vida en todas sus formas.",
                "¡Hay más bacterias en tu cuerpo que células humanas!",
                "Las plantas convierten luz en energía mediante fotosíntesis."
            ];
            const randomFact = facts[Math.floor(Math.random() * facts.length)];
            const factDiv = document.createElement('div');
            factDiv.textContent = randomFact;
            factDiv.style.position = 'absolute';
            factDiv.style.top = '50%';
            factDiv.style.left = '50%';
            factDiv.style.transform = 'translate(-50%, -50%)';
            factDiv.style.background = 'rgba(0,0,0,0.8)';
            factDiv.style.color = '#ffd700';
            factDiv.style.padding = '10px';
            factDiv.style.borderRadius = '10px';
            factDiv.style.zIndex = '1000';
            gameContainer.appendChild(factDiv);
            setTimeout(() => gameContainer.removeChild(factDiv), 3000);
        }

        function gameOver() {
            gameRunning = false;
            alert(`¡Tiempo agotado! Puntuación final: ${score}. ¡Inténtalo de nuevo!`);
            // Reset game
            level = 1;
            score = 0;
            combo = 0;
            timeLeft = 60;
            powerUps = { speed: false, shield: false };
            initLevel();
        }

        gameLoop();
    }

    initLevel();
}

// Función para iniciar el juego de división celular mejorado
function startCellGame() {
    const gameContainer = document.getElementById('cells-game');
    let level = 1;
    let score = 0;
    let multiplier = 1;
    let timeLeft = 45; // Shorter time for intensity
    let mutations = 0;
    let gameRunning = true;

    function initLevel() {
        gameContainer.innerHTML = `
            <div id="cell-field" style="width: 100%; height: 200px; background: #000033; position: relative; border: 2px solid #00ff00; border-radius: 10px;"></div>
            <div id="cell-level">Nivel: ${level}</div>
            <div id="cell-score">Puntuación: ${score}</div>
            <div id="cell-timer">Tiempo: ${timeLeft}s</div>
            <div id="cell-multiplier">Multiplicador: x${multiplier}</div>
            <div id="cell-mutations">Mutaciones: ${mutations}</div>
            <div id="cell-instructions">¡Haz clic en las células para dividirlas! ¡Encuentra mutaciones exóticas!</div>
        `;
        const field = document.getElementById('cell-field');
        let cells = [];
        let exoticCells = [];

        // Create normal cells
        for (let i = 0; i < 5 + level; i++) {
            createCell(false);
        }

        // Add exotic mutation cells
        if (Math.random() < 0.3 + level * 0.1) {
            createCell(true);
        }

        const timerInterval = setInterval(() => {
            timeLeft--;
            document.getElementById('cell-timer').textContent = `Tiempo: ${timeLeft}s`;
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                gameOver();
            }
        }, 1000);

        function createCell(isExotic) {
            const cell = document.createElement('div');
            cell.style.position = 'absolute';
            cell.style.width = '30px';
            cell.style.height = '30px';
            cell.style.borderRadius = '50%';
            cell.style.left = Math.random() * 90 + '%';
            cell.style.top = Math.random() * 80 + '%';
            cell.style.cursor = 'pointer';
            cell.style.transition = 'all 0.3s';

            if (isExotic) {
                cell.style.background = 'radial-gradient(circle, #ff69b4, #ff1493)';
                cell.style.boxShadow = '0 0 10px #ff69b4';
                cell.textContent = '🌀';
                cell.title = '¡Célula mutante exótica!';
                exoticCells.push(cell);
            } else {
                cell.style.background = 'radial-gradient(circle, #00ff00, #008000)';
                cells.push(cell);
            }

            cell.addEventListener('click', () => {
                divideCell(cell, isExotic);
            });

            field.appendChild(cell);
        }

        function divideCell(cell, isExotic) {
            const rect = cell.getBoundingClientRect();
            const fieldRect = field.getBoundingClientRect();
            const x = rect.left - fieldRect.left + rect.width / 2;
            const y = rect.top - fieldRect.top + rect.height / 2;

            if (isExotic) {
                // Exotic mutation effect
                mutations++;
                multiplier += 0.5;
                score += 50 * multiplier;
                document.getElementById('cell-mutations').textContent = `Mutaciones: ${mutations}`;
                document.getElementById('cell-multiplier').textContent = `Multiplicador: x${multiplier.toFixed(1)}`;
                playSound('mutation');
                createQuantumParticles(field, '#ff69b4', 20);
                // Create shockwave
                createShockwaveAt(field, x, y);
                // Show mutation fact
                showMutationFact();
            } else {
                score += 5 * multiplier;
                playSound('division');
                createQuantumParticles(field, '#00ff00', 5);
            }

            document.getElementById('cell-score').textContent = `Puntuación: ${score}`;

            // Animate division
            cell.style.transform = 'scale(0)';
            setTimeout(() => {
                field.removeChild(cell);
                if (!isExotic) {
                    // Create two daughter cells
                    createDaughterCells(x, y);
                } else {
                    // Create multiple exotic cells
                    for (let i = 0; i < 3; i++) {
                        setTimeout(() => createCell(false), i * 200);
                    }
                }
            }, 300);

            // Check level completion
            if (cells.length === 0 && exoticCells.length === 0) {
                level++;
                timeLeft = 45;
                clearInterval(timerInterval);
                setTimeout(() => {
                    alert(`¡Nivel ${level-1} completado! ¡Células cuánticas evolucionando!`);
                    initLevel();
                }, 1000);
            }
        }

        function createDaughterCells(x, y) {
            for (let i = 0; i < 2; i++) {
                const daughter = document.createElement('div');
                daughter.style.position = 'absolute';
                daughter.style.width = '15px';
                daughter.style.height = '15px';
                daughter.style.background = 'radial-gradient(circle, #00ff00, #008000)';
                daughter.style.borderRadius = '50%';
                daughter.style.left = (x - 7.5 + (i * 20 - 10)) + 'px';
                daughter.style.top = (y - 7.5) + 'px';
                daughter.style.cursor = 'pointer';
                daughter.style.transform = 'scale(0)';
                daughter.addEventListener('click', () => divideCell(daughter, false));
                field.appendChild(daughter);
                cells.push(daughter);

                // Animate growth
                setTimeout(() => {
                    daughter.style.transform = 'scale(1)';
                }, 100);
            }
        }

        function createShockwaveAt(element, x, y) {
            const shockwave = document.createElement('div');
            shockwave.style.position = 'absolute';
            shockwave.style.left = x + 'px';
            shockwave.style.top = y + 'px';
            shockwave.style.width = '0px';
            shockwave.style.height = '0px';
            shockwave.style.border = '2px solid #ff69b4';
            shockwave.style.borderRadius = '50%';
            shockwave.style.transform = 'translate(-50%, -50%)';
            shockwave.style.animation = 'shockwave 1s ease-out forwards';
            element.appendChild(shockwave);
            setTimeout(() => element.removeChild(shockwave), 1000);
        }

        function showMutationFact() {
            const facts = [
                "¡Las mutaciones pueden crear superpoderes celulares!",
                "En la evolución, las mutaciones son cambios genéticos.",
                "¡Algunas mutaciones ayudan a los organismos a sobrevivir!",
                "Las células cancerosas son células que se dividen sin control."
            ];
            const randomFact = facts[Math.floor(Math.random() * facts.length)];
            const factDiv = document.createElement('div');
            factDiv.textContent = randomFact;
            factDiv.style.position = 'absolute';
            factDiv.style.top = '50%';
            factDiv.style.left = '50%';
            factDiv.style.transform = 'translate(-50%, -50%)';
            factDiv.style.background = 'rgba(0,0,0,0.9)';
            factDiv.style.color = '#ff69b4';
            factDiv.style.padding = '15px';
            factDiv.style.borderRadius = '10px';
            factDiv.style.border = '2px solid #ff69b4';
            factDiv.style.zIndex = '1000';
            factDiv.style.animation = 'hologram 3s ease-in-out infinite';
            gameContainer.appendChild(factDiv);
            setTimeout(() => gameContainer.removeChild(factDiv), 4000);
        }

        function gameOver() {
            gameRunning = false;
            alert(`¡Tiempo agotado! Puntuación final: ${score}. ¡Las células siguen dividiéndose!`);
            // Reset
            level = 1;
            score = 0;
            multiplier = 1;
            mutations = 0;
            timeLeft = 45;
            initLevel();
        }
    }

    initLevel();
}

// Función para iniciar el juego de ciclo de vida de la planta mejorado
function startPlantGame() {
    const gameContainer = document.getElementById('plants-game');
    let level = 1;
    let score = 0;
    let timeLeft = 50; // 50 seconds per level
    let galacticSeason = 'spring';
    let powerUps = { water: false, sun: false };
    let gameRunning = true;

    const seasons = {
        spring: { emoji: '🌸', name: 'Primavera Galáctica', color: '#ff69b4' },
        summer: { emoji: '☀️', name: 'Verano Estelar', color: '#ffd700' },
        autumn: { emoji: '🍂', name: 'Otoño Cósmico', color: '#ff4500' },
        winter: { emoji: '❄️', name: 'Invierno Nebular', color: '#87CEEB' }
    };

    function initLevel() {
        gameContainer.innerHTML = `
            <div id="plant-season">Estación: ${seasons[galacticSeason].emoji} ${seasons[galacticSeason].name}</div>
            <div id="plant-level">Nivel: ${level}</div>
            <div id="plant-score">Puntuación: ${score}</div>
            <div id="plant-timer">Tiempo: ${timeLeft}s</div>
            <div id="plant-powerups">Power-ups: ${powerUps.water ? '💧' : ''} ${powerUps.sun ? '☀️' : ''}</div>
            <div id="plant-stages" style="display: flex; justify-content: space-around; margin: 20px 0;">
                <div class="stage" data-stage="seed" onclick="growStage('seed')">🌰 Semilla</div>
                <div class="stage" data-stage="sprout" onclick="growStage('sprout')">🌱 Brote</div>
                <div class="stage" data-stage="plant" onclick="growStage('plant')">🌿 Planta</div>
                <div class="stage" data-stage="flower" onclick="growStage('flower')">🌸 Flor</div>
            </div>
            <div id="plant-display" style="font-size: 3em; margin: 20px 0;"></div>
            <div id="plant-instructions">¡Haz clic en las etapas correctas para hacer crecer la planta! ¡Encuentra power-ups estelares!</div>
        `;

        // Add drag-drop elements
        const dragDropContainer = document.createElement('div');
        dragDropContainer.id = 'enhanced-drag-drop';
        dragDropContainer.innerHTML = `
            <p>Arrastra las partes de la planta a sus zonas correctas:</p>
            <div class="draggable-plant" draggable="true" data-part="root">🌿 Raíz</div>
            <div class="draggable-plant" draggable="true" data-part="stem">🌱 Tallo</div>
            <div class="draggable-plant" draggable="true" data-part="leaf">🍃 Hoja</div>
            <div class="drop-zone-plant" data-zone="root">🌍 Zona Raíz</div>
            <div class="drop-zone-plant" data-zone="stem">🚀 Zona Tallo</div>
            <div class="drop-zone-plant" data-zone="leaf">🌌 Zona Hoja</div>
        `;
        gameContainer.appendChild(dragDropContainer);

        // Add power-up spawners
        if (Math.random() < 0.4) {
            const powerUp = document.createElement('div');
            powerUp.className = 'power-up-spawn';
            powerUp.textContent = Math.random() < 0.5 ? '💧' : '☀️';
            powerUp.style.position = 'absolute';
            powerUp.style.left = Math.random() * 80 + '%';
            powerUp.style.top = Math.random() * 60 + '%';
            powerUp.style.cursor = 'pointer';
            powerUp.onclick = () => collectPlantPowerUp(powerUp);
            gameContainer.appendChild(powerUp);
        }

        let currentStage = 0;
        const stages = ['seed', 'sprout', 'plant', 'flower'];
        const emojis = ['🌰', '🌱', '🌿', '🌸'];

        const timerInterval = setInterval(() => {
            timeLeft--;
            document.getElementById('plant-timer').textContent = `Tiempo: ${timeLeft}s`;
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                gameOver();
            }
        }, 1000);

        // Enhanced drag and drop
        const draggables = document.querySelectorAll('.draggable-plant');
        const dropZones = document.querySelectorAll('.drop-zone-plant');

        draggables.forEach(draggable => {
            draggable.addEventListener('dragstart', (e) => {
                draggable.classList.add('dragging-plant');
                playSound('drag');
                // Create enhanced trail
                createEnhancedTrail(e, draggable);
            });

            draggable.addEventListener('dragend', () => {
                draggable.classList.remove('dragging-plant');
            });
        });

        dropZones.forEach(zone => {
            zone.addEventListener('dragover', e => {
                e.preventDefault();
                zone.classList.add('hovered-plant');
                // Magnetic effect
                applyMagneticEffect(zone, e);
            });

            zone.addEventListener('dragleave', () => {
                zone.classList.remove('hovered-plant');
            });

            zone.addEventListener('drop', e => {
                e.preventDefault();
                zone.classList.remove('hovered-plant');
                const dragged = document.querySelector('.dragging-plant');
                const part = dragged.dataset.part;
                const zoneType = zone.dataset.zone;
                if (part === zoneType) {
                    zone.textContent = dragged.textContent;
                    dragged.style.display = 'none';
                    score += 20;
                    document.getElementById('plant-score').textContent = `Puntuación: ${score}`;
                    playSound('success');
                    createQuantumParticles(zone, '#32CD32', 15);
                    createConfetti(zone);
                    showPlantFact();
                } else {
                    playSound('error');
                    createErrorEffect(zone);
                }
            });
        });

        window.growStage = function(stage) {
            if (stage === stages[currentStage]) {
                document.getElementById('plant-display').textContent = emojis[currentStage];
                currentStage++;
                score += 10 * (powerUps.sun ? 2 : 1);
                document.getElementById('plant-score').textContent = `Puntuación: ${score}`;
                playSound('grow');
                createQuantumParticles(gameContainer, seasons[galacticSeason].color, 10);

                // Season-specific effects
                if (galacticSeason === 'summer' && powerUps.sun) {
                    createQuantumParticles(gameContainer, '#ffd700', 20);
                }

                if (currentStage === stages.length) {
                    level++;
                    changeGalacticSeason();
                    timeLeft = 50;
                    clearInterval(timerInterval);
                    setTimeout(() => {
                        alert(`¡Planta completamente crecida en ${seasons[galacticSeason].name}! ¡Nivel ${level-1} completado!`);
                        initLevel();
                    }, 1000);
                }
            } else {
                playSound('error');
                createErrorEffect(gameContainer);
            }
        };

        function collectPlantPowerUp(powerUp) {
            if (powerUp.textContent === '💧') {
                powerUps.water = true;
                setTimeout(() => powerUps.water = false, 20000);
            } else if (powerUp.textContent === '☀️') {
                powerUps.sun = true;
                setTimeout(() => powerUps.sun = false, 25000);
            }
            document.getElementById('plant-powerups').innerHTML = `Power-ups: ${powerUps.water ? '💧' : ''} ${powerUps.sun ? '☀️' : ''}`;
            playSound('powerup');
            createQuantumParticles(powerUp, '#ff69b4', 15);
            powerUp.remove();
        }

        function changeGalacticSeason() {
            const seasonKeys = Object.keys(seasons);
            const currentIndex = seasonKeys.indexOf(galacticSeason);
            galacticSeason = seasonKeys[(currentIndex + 1) % seasonKeys.length];
        }

        function showPlantFact() {
            const facts = [
                "¡Las raíces absorben agua y nutrientes del suelo galáctico!",
                "Los tallos transportan agua como ríos estelares.",
                "¡Las hojas convierten luz en energía mediante fotosíntesis!",
                "Las flores son como estrellas en el jardín cósmico."
            ];
            const randomFact = facts[Math.floor(Math.random() * facts.length)];
            const factDiv = document.createElement('div');
            factDiv.textContent = randomFact;
            factDiv.style.position = 'absolute';
            factDiv.style.top = '60%';
            factDiv.style.left = '50%';
            factDiv.style.transform = 'translate(-50%, -50%)';
            factDiv.style.background = 'rgba(0,0,0,0.9)';
            factDiv.style.color = seasons[galacticSeason].color;
            factDiv.style.padding = '15px';
            factDiv.style.borderRadius = '10px';
            factDiv.style.border = `2px solid ${seasons[galacticSeason].color}`;
            factDiv.style.zIndex = '1000';
            factDiv.style.animation = 'hologram 4s ease-in-out infinite';
            gameContainer.appendChild(factDiv);
            setTimeout(() => gameContainer.removeChild(factDiv), 5000);
        }

        function createEnhancedTrail(e, element) {
            const trail = document.createElement('div');
            trail.style.position = 'fixed';
            trail.style.left = e.clientX + 'px';
            trail.style.top = e.clientY + 'px';
            trail.style.width = '15px';
            trail.style.height = '15px';
            trail.style.background = `radial-gradient(circle, ${seasons[galacticSeason].color}, transparent)`;
            trail.style.borderRadius = '50%';
            trail.style.pointerEvents = 'none';
            trail.style.animation = 'trailFade 0.8s ease-out forwards';
            document.body.appendChild(trail);
            setTimeout(() => document.body.removeChild(trail), 800);
        }

        function gameOver() {
            gameRunning = false;
            alert(`¡Tiempo agotado en ${seasons[galacticSeason].name}! Puntuación final: ${score}. ¡Las plantas siguen creciendo!`);
            // Reset
            level = 1;
            score = 0;
            galacticSeason = 'spring';
            powerUps = { water: false, sun: false };
            timeLeft = 50;
            initLevel();
        }
    }

    initLevel();
}

// Función para iniciar el juego de emparejamiento de animales mejorado
function startAnimalGame() {
    const gameContainer = document.getElementById('animals-game');
    let level = 1;
    let score = 0;
    let timeLeft = 40; // Shorter time for challenge
    let evolutionStage = 0;
    let alienHabitats = false;
    let gameRunning = true;

    const habitats = {
        normal: [
            { name: 'savanna', emoji: '🌾', animals: ['lion', 'elephant', 'giraffe'] },
            { name: 'ocean', emoji: '🌊', animals: ['fish', 'shark', 'whale'] },
            { name: 'sky', emoji: '☁️', animals: ['bird', 'eagle', 'butterfly'] }
        ],
        alien: [
            { name: 'crystalo', emoji: '💎', animals: ['crystal_lion', 'crystal_fish', 'crystal_bird'] },
            { name: 'nebula', emoji: '🌌', animals: ['nebula_lion', 'nebula_fish', 'nebula_bird'] },
            { name: 'plasma', emoji: '⚡', animals: ['plasma_lion', 'plasma_fish', 'plasma_bird'] }
        ]
    };

    const animalEmojis = {
        lion: '🦁', fish: '🐠', bird: '🐦',
        crystal_lion: '🦁💎', crystal_fish: '🐠💎', crystal_bird: '🐦💎',
        nebula_lion: '🦁🌌', nebula_fish: '🐠🌌', nebula_bird: '🐦🌌',
        plasma_lion: '🦁⚡', plasma_fish: '🐠⚡', plasma_bird: '🐦⚡'
    };

    function initLevel() {
        const currentHabitats = alienHabitats ? habitats.alien : habitats.normal;
        const selectedHabitat = currentHabitats[Math.floor(Math.random() * currentHabitats.length)];

        gameContainer.innerHTML = `
            <div id="animal-level">Nivel: ${level} | Evolución: ${evolutionStage}/5</div>
            <div id="animal-score">Puntuación: ${score}</div>
            <div id="animal-timer">Tiempo: ${timeLeft}s</div>
            <div id="animal-habitat">Hábitat: ${selectedHabitat.emoji} ${selectedHabitat.name.charAt(0).toUpperCase() + selectedHabitat.name.slice(1)}</div>
            <div id="animal-matches" style="display: flex; flex-wrap: wrap; justify-content: space-around; margin: 20px 0;">
                ${selectedHabitat.animals.map(animal => `<div class="animal-item" data-animal="${animal}" draggable="true">${animalEmojis[animal]}</div>`).join('')}
                <div class="habitat-zone" data-habitat="${selectedHabitat.name}">${selectedHabitat.emoji} ${selectedHabitat.name.charAt(0).toUpperCase() + selectedHabitat.name.slice(1)}</div>
            </div>
            <div id="animal-instructions">¡Arrastra los animales a su hábitat correcto! ¡Encuentra criaturas alienígenas!</div>
        `;

        // Add evolution power-ups
        if (Math.random() < 0.3 + evolutionStage * 0.1) {
            const evolutionPowerUp = document.createElement('div');
            evolutionPowerUp.className = 'evolution-powerup';
            evolutionPowerUp.textContent = '🌀';
            evolutionPowerUp.title = '¡Power-up de evolución!';
            evolutionPowerUp.style.position = 'absolute';
            evolutionPowerUp.style.left = Math.random() * 80 + '%';
            evolutionPowerUp.style.top = Math.random() * 60 + '%';
            evolutionPowerUp.style.cursor = 'pointer';
            evolutionPowerUp.onclick = () => collectEvolutionPowerUp(evolutionPowerUp);
            gameContainer.appendChild(evolutionPowerUp);
        }

        let matchedAnimals = 0;
        const animalItems = document.querySelectorAll('.animal-item');
        const habitatZones = document.querySelectorAll('.habitat-zone');

        const timerInterval = setInterval(() => {
            timeLeft--;
            document.getElementById('animal-timer').textContent = `Tiempo: ${timeLeft}s`;
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                gameOver();
            }
        }, 1000);

        animalItems.forEach(item => {
            item.addEventListener('dragstart', (e) => {
                item.classList.add('dragging-animal');
                playSound('drag');
                createAnimalTrail(e, item);
            });

            item.addEventListener('dragend', () => {
                item.classList.remove('dragging-animal');
            });
        });

        habitatZones.forEach(zone => {
            zone.addEventListener('dragover', e => {
                e.preventDefault();
                zone.classList.add('hovered-habitat');
                applyMagneticEffect(zone, e);
            });

            zone.addEventListener('dragleave', () => {
                zone.classList.remove('hovered-habitat');
            });

            zone.addEventListener('drop', e => {
                e.preventDefault();
                zone.classList.remove('hovered-habitat');
                const dragged = document.querySelector('.dragging-animal');
                const animal = dragged.dataset.animal;
                const habitat = zone.dataset.habitat;

                if (animal.includes(habitat) || (habitat === 'savanna' && animal === 'lion') ||
                    (habitat === 'ocean' && animal === 'fish') || (habitat === 'sky' && animal === 'bird')) {
                    zone.innerHTML += ' ' + dragged.textContent;
                    dragged.style.display = 'none';
                    matchedAnimals++;
                    score += 15 + evolutionStage * 5;
                    document.getElementById('animal-score').textContent = `Puntuación: ${score}`;
                    playSound('success');
                    createConfetti(zone);
                    showAnimalEvolutionFact();

                    if (matchedAnimals === selectedHabitat.animals.length) {
                        level++;
                        evolutionStage++;
                        if (evolutionStage >= 3) alienHabitats = true;
                        timeLeft = 40;
                        clearInterval(timerInterval);
                        setTimeout(() => {
                            alert(`¡Nivel ${level-1} completado! ¡Animales evolucionando!`);
                            initLevel();
                        }, 1000);
                    }
                } else {
                    playSound('error');
                    createErrorEffect(zone);
                    // Evolution penalty
                    evolutionStage = Math.max(0, evolutionStage - 1);
                    document.getElementById('animal-level').textContent = `Nivel: ${level} | Evolución: ${evolutionStage}/5`;
                }
            });
        });

        function collectEvolutionPowerUp(powerUp) {
            evolutionStage++;
            document.getElementById('animal-level').textContent = `Nivel: ${level} | Evolución: ${evolutionStage}/5`;
            playSound('powerup');
            createQuantumParticles(powerUp, '#ff69b4', 20);
            powerUp.remove();
        }

        function createAnimalTrail(e, element) {
            const trail = document.createElement('div');
            trail.style.position = 'fixed';
            trail.style.left = e.clientX + 'px';
            trail.style.top = e.clientY + 'px';
            trail.style.width = '20px';
            trail.style.height = '20px';
            trail.style.background = 'radial-gradient(circle, #ffd700, transparent)';
            trail.style.borderRadius = '50%';
            trail.style.pointerEvents = 'none';
            trail.style.animation = 'trailFade 1s ease-out forwards';
            document.body.appendChild(trail);
            setTimeout(() => document.body.removeChild(trail), 1000);
        }

        function showAnimalEvolutionFact() {
            const facts = [
                "¡La evolución adapta a los animales a sus entornos!",
                "Los animales desarrollan características especiales para sobrevivir.",
                "¡La selección natural favorece a los mejor adaptados!",
                "Los hábitats determinan cómo evolucionan las especies."
            ];
            const randomFact = facts[Math.floor(Math.random() * facts.length)];
            const factDiv = document.createElement('div');
            factDiv.textContent = randomFact;
            factDiv.style.position = 'absolute';
            factDiv.style.top = '50%';
            factDiv.style.left = '50%';
            factDiv.style.transform = 'translate(-50%, -50%)';
            factDiv.style.background = 'rgba(0,0,0,0.9)';
            factDiv.style.color = '#87CEEB';
            factDiv.style.padding = '15px';
            factDiv.style.borderRadius = '10px';
            factDiv.style.border = '2px solid #87CEEB';
            factDiv.style.zIndex = '1000';
            factDiv.style.animation = 'hologram 4s ease-in-out infinite';
            gameContainer.appendChild(factDiv);
            setTimeout(() => gameContainer.removeChild(factDiv), 5000);
        }

        function gameOver() {
            gameRunning = false;
            alert(`¡Tiempo agotado! Puntuación final: ${score}. ¡Los animales siguen evolucionando!`);
            // Reset
            level = 1;
            score = 0;
            evolutionStage = 0;
            alienHabitats = false;
            timeLeft = 40;
            initLevel();
        }
    }

    initLevel();
}

// Función para iniciar el juego de laboratorio mejorado
function startLabGame() {
    const gameContainer = document.getElementById('lab-game');
    let level = 1;
    let score = 0;
    let timeLeft = 30; // Very short for intensity
    let experimentsCompleted = 0;
    let alienLab = false;
    let gameRunning = true;

    const chemicals = {
        normal: [
            { name: 'water', emoji: '💧', type: 'solvent' },
            { name: 'acid', emoji: '🧪', type: 'acid' },
            { name: 'base', emoji: '⚗️', type: 'base' },
            { name: 'salt', emoji: '🧂', type: 'salt' }
        ],
        alien: [
            { name: 'plasma', emoji: '⚡', type: 'energy' },
            { name: 'crystal', emoji: '💎', type: 'mineral' },
            { name: 'nebula', emoji: '🌌', type: 'gas' },
            { name: 'quantum', emoji: '🌀', type: 'quantum' }
        ]
    };

    const reactions = {
        normal: {
            'acid-base': { result: '¡Reacción neutralizada! 💥', points: 20, effect: 'neutralization' },
            'water-salt': { result: '¡Solución salina creada! 🧂💧', points: 15, effect: 'solution' },
            'acid-water': { result: '¡Dilución ácida! ⚠️', points: 10, effect: 'dilution' },
            'base-salt': { result: '¡Reacción básica! 🧫', points: 12, effect: 'basic' }
        },
        alien: {
            'plasma-crystal': { result: '¡Fusión energética! 🌟', points: 30, effect: 'fusion' },
            'nebula-quantum': { result: '¡Singularidad creada! 🕳️', points: 40, effect: 'singularity' },
            'plasma-nebula': { result: '¡Tormenta cósmica! 🌪️', points: 25, effect: 'storm' },
            'crystal-quantum': { result: '¡Cristal cuántico! 💎🌀', points: 35, effect: 'quantum_crystal' }
        }
    };

    function initLevel() {
        const currentChemicals = alienLab ? chemicals.alien : chemicals.normal;
        const currentReactions = alienLab ? reactions.alien : reactions.normal;

        gameContainer.innerHTML = `
            <div id="lab-level">Nivel: ${level} | Experimentos: ${experimentsCompleted}/5</div>
            <div id="lab-score">Puntuación: ${score}</div>
            <div id="lab-timer">Tiempo: ${timeLeft}s</div>
            <div id="lab-type">${alienLab ? 'Laboratorio Alienígena 🛸' : 'Laboratorio Terrestre 🔬'}</div>
            <div id="lab-equipment" style="display: flex; flex-wrap: wrap; justify-content: space-around; margin: 20px 0;">
                ${currentChemicals.map(chem => `<div class="chemical" data-element="${chem.name}" onclick="mixChemical('${chem.name}')">${chem.emoji} ${chem.name.charAt(0).toUpperCase() + chem.name.slice(1)}</div>`).join('')}
            </div>
            <div id="reaction-result"></div>
            <div id="lab-instructions">¡Mezcla elementos químicos para crear reacciones explosivas! ¡Encuentra elementos alienígenas!</div>
        `;

        // Add explosive power-ups
        if (Math.random() < 0.3 + level * 0.1) {
            const powerUp = document.createElement('div');
            powerUp.className = 'explosive-powerup';
            powerUp.textContent = '💣';
            powerUp.title = '¡Power-up explosivo!';
            powerUp.style.position = 'absolute';
            powerUp.style.left = Math.random() * 75 + '%';
            powerUp.style.top = Math.random() * 55 + '%';
            powerUp.style.cursor = 'pointer';
            powerUp.onclick = () => collectExplosivePowerUp(powerUp);
            gameContainer.appendChild(powerUp);
        }

        let mixed = [];
        const timerInterval = setInterval(() => {
            timeLeft--;
            document.getElementById('lab-timer').textContent = `Tiempo: ${timeLeft}s`;
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                gameOver();
            }
        }, 1000);

        window.mixChemical = function(element) {
            mixed.push(element);
            if (mixed.length === 2) {
                const resultDiv = document.getElementById('reaction-result');
                const reactionKey = mixed.sort().join('-');
                const reaction = currentReactions[reactionKey];

                if (reaction) {
                    resultDiv.textContent = reaction.result;
                    score += reaction.points;
                    experimentsCompleted++;
                    document.getElementById('lab-score').textContent = `Puntuación: ${score}`;
                    document.getElementById('lab-level').textContent = `Nivel: ${level} | Experimentos: ${experimentsCompleted}/5`;
                    playSound('reaction');
                    createReactionEffect(reaction.effect, gameContainer);
                    showReactionFact(reaction.effect);

                    if (experimentsCompleted >= 5) {
                        level++;
                        if (level >= 3) alienLab = true;
                        timeLeft = 30;
                        experimentsCompleted = 0;
                        clearInterval(timerInterval);
                        setTimeout(() => {
                            alert(`¡Nivel ${level-1} completado! ¡Laboratorio evolucionando!`);
                            initLevel();
                        }, 1000);
                    }
                } else {
                    resultDiv.textContent = '¡Reacción fallida! Intenta de nuevo.';
                    score = Math.max(0, score - 5);
                    document.getElementById('lab-score').textContent = `Puntuación: ${score}`;
                    playSound('error');
                    createErrorEffect(gameContainer);
                }
                mixed = [];
            }
        };

        function collectExplosivePowerUp(powerUp) {
            // Create massive explosion effect
            createQuantumParticles(powerUp, '#ff4500', 50);
            score += 50;
            document.getElementById('lab-score').textContent = `Puntuación: ${score}`;
            playSound('explosion');
            powerUp.remove();
            // Bonus experiments
            experimentsCompleted += 2;
            document.getElementById('lab-level').textContent = `Nivel: ${level} | Experimentos: ${experimentsCompleted}/5`;
        }

        function createReactionEffect(effect, container) {
            switch (effect) {
                case 'neutralization':
                    createQuantumParticles(container, '#00ffff', 20);
                    break;
                case 'solution':
                    createQuantumParticles(container, '#87CEEB', 15);
                    break;
                case 'fusion':
                    createQuantumParticles(container, '#ffd700', 30);
                    createShockwaveAt(container, 50, 50);
                    break;
                case 'singularity':
                    createQuantumParticles(container, '#ff69b4', 40);
                    createShockwaveAt(container, 50, 50);
                    break;
                case 'storm':
                    createQuantumParticles(container, '#9370DB', 25);
                    break;
                case 'quantum_crystal':
                    createQuantumParticles(container, '#00ffff', 35);
                    createConfetti(container);
                    break;
                default:
                    createQuantumParticles(container, '#ff69b4', 15);
            }
        }

        function showReactionFact(effect) {
            const facts = {
                neutralization: "¡La neutralización balancea ácidos y bases!",
                solution: "¡Las soluciones disuelven sustancias uniformemente!",
                fusion: "¡La fusión combina elementos con energía extrema!",
                singularity: "¡Una singularidad es un punto de densidad infinita!",
                storm: "¡Las tormentas cósmicas crean nuevos elementos!",
                quantum_crystal: "¡Los cristales cuánticos existen en múltiples estados!",
                dilution: "¡La dilución reduce la concentración de soluciones!",
                basic: "¡Las reacciones básicas aumentan el pH!"
            };
            const fact = facts[effect] || "¡La química crea magia en el laboratorio!";
            const factDiv = document.createElement('div');
            factDiv.textContent = fact;
            factDiv.style.position = 'absolute';
            factDiv.style.top = '40%';
            factDiv.style.left = '50%';
            factDiv.style.transform = 'translate(-50%, -50%)';
            factDiv.style.background = 'rgba(0,0,0,0.9)';
            factDiv.style.color = '#ff69b4';
            factDiv.style.padding = '15px';
            factDiv.style.borderRadius = '10px';
            factDiv.style.border = '2px solid #ff69b4';
            factDiv.style.zIndex = '1000';
            factDiv.style.animation = 'hologram 4s ease-in-out infinite';
            gameContainer.appendChild(factDiv);
            setTimeout(() => gameContainer.removeChild(factDiv), 5000);
        }

        function gameOver() {
            gameRunning = false;
            alert(`¡Tiempo agotado! Puntuación final: ${score}. ¡Los experimentos continúan!`);
            // Reset
            level = 1;
            score = 0;
            experimentsCompleted = 0;
            alienLab = false;
            timeLeft = 30;
            initLevel();
        }
    }

    initLevel();
}

// Función para iniciar la aventura biológica
function startBiologyAdventure() {
    const gameContainer = document.getElementById('biology-game');
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');
    let player = { x: 50, y: 320, width: 30, height: 30, color: '#ff6b6b' };
    let items = [];
    let obstacles = [];
    let score = 0;
    let lives = 3;
    let keys = {};

    document.addEventListener('keydown', (e) => keys[e.key] = true);
    document.addEventListener('keyup', (e) => keys[e.key] = false);

    function createItems() {
        if (Math.random() < 0.02) {
            items.push({ x: 600, y: Math.random() * 350, type: 'cell' });
        }
    }

    function createObstacles() {
        if (Math.random() < 0.01) {
            obstacles.push({ x: 600, y: Math.random() * 350, width: 20, height: 20 });
        }
    }

    function update() {
        // Movimiento del jugador
        if (keys['ArrowLeft'] && player.x > 0) player.x -= 5;
        if (keys['ArrowRight'] && player.x < 570) player.x += 5;
        if (keys['ArrowUp'] && player.y > 0) player.y -= 5;
        if (keys['ArrowDown'] && player.y < 370) player.y += 5;

        // Actualizar items
        items.forEach((item, index) => {
            item.x -= 3;
            if (Math.abs(player.x - item.x) < 30 && Math.abs(player.y - item.y) < 30) {
                items.splice(index, 1);
                score += 10;
                document.getElementById('score-display').textContent = `Puntuación: ${score}`;
                playSound('collect');
            }
        });

        // Actualizar obstáculos
        obstacles.forEach((obs, index) => {
            obs.x -= 4;
            if (Math.abs(player.x - obs.x) < 30 && Math.abs(player.y - obs.y) < 30) {
                obstacles.splice(index, 1);
                lives--;
                document.getElementById('lives-display').textContent = `Vidas: ${lives}`;
                playSound('error');
                if (lives <= 0) {
                    alert('¡Juego terminado! Puntuación final: ' + score);
                    resetGame();
                }
            }
        });

        createItems();
        createObstacles();
    }

    function draw() {
        ctx.clearRect(0, 0, 600, 400);
        // Dibujar jugador
        ctx.fillStyle = player.color;
        ctx.fillRect(player.x, player.y, player.width, player.height);

        // Dibujar items
        items.forEach(item => {
            ctx.fillStyle = '#00ff00';
            ctx.fillText('🧬', item.x, item.y);
        });

        // Dibujar obstáculos
        obstacles.forEach(obs => {
            ctx.fillStyle = '#ff0000';
            ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
        });
    }

    function resetGame() {
        player.x = 50;
        player.y = 320;
        items = [];
        obstacles = [];
        score = 0;
        lives = 3;
        document.getElementById('score-display').textContent = `Puntuación: ${score}`;
        document.getElementById('lives-display').textContent = `Vidas: ${lives}`;
    }

    function gameLoop() {
        update();
        draw();
        requestAnimationFrame(gameLoop);
    }
    gameLoop();
}
        color: '#ff6b6b',

// Función para juego de división celular
function cellDivisionGame() {
    startCellGame();
}

// Función para iniciar el juego de trivia biológica
function startTriviaGame() {
    const gameContainer = document.getElementById('trivia-game');
    const questions = [
        { question: "¿Qué son las células?", options: ["Bloques de construcción de la vida", "Estrellas en el cielo", "Ríos en la tierra"], answer: 0 },
        { question: "¿Cómo se reproducen las plantas?", options: ["Con semillas", "Nadando", "Volando"], answer: 0 },
        { question: "¿Dónde viven los peces?", options: ["En el agua", "En el aire", "En la tierra"], answer: 0 },
        { question: "¿Qué bombea la sangre en el cuerpo?", options: ["El corazón", "El cerebro", "Los pulmones"], answer: 0 },
        { question: "¿Qué necesitan las plantas para crecer?", options: ["Agua, luz y aire", "Solo agua", "Solo luz"], answer: 0 }
    ];
    let currentQuestion = 0;
    let score = 0;

    function showQuestion() {
        if (currentQuestion < questions.length) {
            const q = questions[currentQuestion];
            document.getElementById('trivia-question').textContent = q.question;
            document.getElementById('trivia-options').innerHTML = q.options.map((option, index) =>
                `<button onclick="answerTrivia(${index})">${option}</button>`
            ).join('');
        } else {
            document.getElementById('trivia-question').textContent = `¡Juego terminado! Puntuación final: ${score}/${questions.length}`;
            document.getElementById('trivia-options').innerHTML = '';
            createQuantumParticles(gameContainer, '#ffd700', 20);
        }
    }

    window.answerTrivia = function(selected) {
        const q = questions[currentQuestion];
        if (selected === q.answer) {
            score++;
            playSound('success');
            createQuantumParticles(gameContainer, '#00ff00', 10);
        } else {
            playSound('error');
            createErrorEffect(gameContainer);
        }
        document.getElementById('trivia-score').textContent = `Puntuación: ${score}`;
        currentQuestion++;
        showQuestion();
    };

    showQuestion();
}

// Función para juego de sistemas corporales mejorado
function bodySystemsGame() {
    const container = document.getElementById('body-systems');
    let level = 1;
    let score = 0;
    let timeLeft = 35; // Shorter time for intensity
    let missionsCompleted = 0;
    let organPowers = { heart: false, brain: false, lungs: false, stomach: false };
    let gameRunning = true;

    const bodyParts = {
        heart: { emoji: '💖', name: 'Corazón', system: 'Circulatorio', power: 'Velocidad', fact: '¡Bombea sangre como una bomba galáctica!' },
        brain: { emoji: '🧠', name: 'Cerebro', system: 'Nervioso', power: 'Inteligencia', fact: '¡Controla todo como un supercomputador!' },
        lungs: { emoji: '🫁', name: 'Pulmones', system: 'Respiratorio', power: 'Resistencia', fact: '¡Intercambian oxígeno como filtros estelares!' },
        stomach: { emoji: '🍽️', name: 'Estómago', system: 'Digestivo', power: 'Fuerza', fact: '¡Digiere comida como un reactor nuclear!' }
    };

    function initLevel() {
        container.innerHTML = `
            <div id="body-level">Nivel: ${level} | Misiones: ${missionsCompleted}/4</div>
            <div id="body-score">Puntuación: ${score}</div>
            <div id="body-timer">Tiempo: ${timeLeft}s</div>
            <div id="body-powers">Poderes: ${organPowers.heart ? '💖' : ''} ${organPowers.brain ? '🧠' : ''} ${organPowers.lungs ? '🫁' : ''} ${organPowers.stomach ? '🍽️' : ''}</div>
            <div id="body-parts" style="display: flex; flex-wrap: wrap; justify-content: space-around; margin: 20px 0;">
                ${Object.keys(bodyParts).map(part => `<div class="body-part" data-part="${part}" onclick="selectBodyPart('${part}')">${bodyParts[part].emoji} ${bodyParts[part].name}</div>`).join('')}
            </div>
            <div id="body-info"></div>
            <div id="body-mission">Misión: ¡Explora todos los órganos para completar el nivel!</div>
            <div id="body-instructions">¡Haz clic en los órganos para activar sus poderes galácticos!</div>
        `;

        // Add holographic power-ups
        if (Math.random() < 0.4) {
            const powerUp = document.createElement('div');
            powerUp.className = 'holographic-powerup';
            powerUp.textContent = '🔮';
            powerUp.title = '¡Power-up holográfico!';
            powerUp.style.position = 'absolute';
            powerUp.style.left = Math.random() * 70 + '%';
            powerUp.style.top = Math.random() * 50 + '%';
            powerUp.style.cursor = 'pointer';
            powerUp.onclick = () => collectHolographicPowerUp(powerUp);
            container.appendChild(powerUp);
        }

        let selected = [];
        const timerInterval = setInterval(() => {
            timeLeft--;
            document.getElementById('body-timer').textContent = `Tiempo: ${timeLeft}s`;
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                gameOver();
            }
        }, 1000);

        window.selectBodyPart = function(part) {
            if (!selected.includes(part)) {
                selected.push(part);
                missionsCompleted++;
                organPowers[part] = true;
                score += 15 + level * 5;
                document.getElementById('body-score').textContent = `Puntuación: ${score}`;
                document.getElementById('body-level').textContent = `Nivel: ${level} | Misiones: ${missionsCompleted}/4`;
                document.getElementById('body-powers').innerHTML = `Poderes: ${organPowers.heart ? '💖' : ''} ${organPowers.brain ? '🧠' : ''} ${organPowers.lungs ? '🫁' : ''} ${organPowers.stomach ? '🍽️' : ''}`;
                document.getElementById('body-info').innerHTML += `<p>¡Activaste el ${bodyParts[part].name}! Sistema: ${bodyParts[part].system}. Poder: ${bodyParts[part].power}.</p>`;
                playSound('discover');
                createQuantumParticles(container, '#ff69b4', 15);
                showOrganHologram(part);

                if (missionsCompleted === 4) {
                    level++;
                    timeLeft = 35;
                    missionsCompleted = 0;
                    clearInterval(timerInterval);
                    setTimeout(() => {
                        alert(`¡Nivel ${level-1} completado! ¡Cuerpo humano evolucionando!`);
                        initLevel();
                    }, 1000);
                }
            }
        };

        function collectHolographicPowerUp(powerUp) {
            // Boost all powers temporarily
            Object.keys(organPowers).forEach(key => organPowers[key] = true);
            document.getElementById('body-powers').innerHTML = `Poderes: 💖🧠🫁🍽️`;
            score += 25;
            document.getElementById('body-score').textContent = `Puntuación: ${score}`;
            playSound('powerup');
            createQuantumParticles(powerUp, '#00ffff', 25);
            powerUp.remove();
            setTimeout(() => {
                Object.keys(organPowers).forEach(key => organPowers[key] = false);
                document.getElementById('body-powers').innerHTML = `Poderes: ${organPowers.heart ? '💖' : ''} ${organPowers.brain ? '🧠' : ''} ${organPowers.lungs ? '🫁' : ''} ${organPowers.stomach ? '🍽️' : ''}`;
            }, 10000);
        }

        function showOrganHologram(part) {
            const hologram = document.createElement('div');
            hologram.className = 'organ-hologram';
            hologram.innerHTML = `
                <div style="font-size: 4em; animation: hologram 3s ease-in-out infinite;">${bodyParts[part].emoji}</div>
                <p style="color: #00ffff; font-weight: bold;">${bodyParts[part].name}</p>
                <p>${bodyParts[part].fact}</p>
            `;
            hologram.style.position = 'absolute';
            hologram.style.top = '30%';
            hologram.style.left = '50%';
            hologram.style.transform = 'translate(-50%, -50%)';
            hologram.style.background = 'rgba(0,0,0,0.9)';
            hologram.style.border = '3px solid #00ffff';
            hologram.style.borderRadius = '15px';
            hologram.style.padding = '20px';
            hologram.style.zIndex = '1000';
            hologram.style.animation = 'hologram 4s ease-in-out infinite';
            container.appendChild(hologram);
            setTimeout(() => container.removeChild(hologram), 5000);
        }

        function gameOver() {
            gameRunning = false;
            alert(`¡Tiempo agotado! Puntuación final: ${score}. ¡El cuerpo humano sigue funcionando!`);
            // Reset
            level = 1;
            score = 0;
            missionsCompleted = 0;
            organPowers = { heart: false, brain: false, lungs: false, stomach: false };
            timeLeft = 35;
            initLevel();
        }
    }

    initLevel();
}

// Función para mostrar la galería con zoom
function zoomImage(imageSrc) {
    const modal = document.getElementById('image-modal');
    const zoomedImage = document.getElementById('zoomed-image');
    const caption = document.getElementById('image-caption');

    zoomedImage.src = imageSrc;
    caption.textContent = "Imagen ampliada del universo biológico";
    modal.style.display = 'block';

    playSound('zoom');
    createQuantumParticles(modal, '#00ffff', 20);
}

// Función para cerrar el modal de imagen
function closeModal() {
    document.getElementById('image-modal').style.display = 'none';
}

// Función para filtrar el glosario
function filterGlossary() {
    const searchTerm = document.getElementById('glossary-search').value.toLowerCase();
    const terms = document.querySelectorAll('.glossary-term');

    terms.forEach(term => {
        const text = term.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            term.style.display = 'block';
        } else {
            term.style.display = 'none';
        }
    });
}

// Función para mostrar definición del glosario
function showDefinition(term) {
    const modal = document.getElementById('definition-modal');
    const title = document.getElementById('term-title');
    const definition = document.getElementById('term-definition');
    const examples = document.getElementById('term-examples');

    const definitions = {
        célula: {
            title: "🧬 Célula",
            definition: "La célula es la unidad básica estructural y funcional de todos los organismos vivos. Es capaz de realizar todas las funciones necesarias para la vida.",
            examples: "Ejemplos: Células sanguíneas, células nerviosas, células vegetales."
        },
        adn: {
            title: "🧬 ADN (Ácido Desoxirribonucleico)",
            definition: "Molécula que contiene la información genética heredada de los padres a los hijos. Forma una doble hélice y contiene las instrucciones para construir proteínas.",
            examples: "Ejemplos: Cromosomas, genes, secuencia genética."
        },
        fotosíntesis: {
            title: "☀️ Fotosíntesis",
            definition: "Proceso químico por el cual las plantas, algas y algunas bacterias convierten la luz solar en energía química, produciendo oxígeno como subproducto.",
            examples: "Ejemplos: Plantas verdes, algas, cianobacterias."
        },
        evolución: {
            title: "🦕 Evolución",
            definition: "Proceso gradual de cambio en las especies a lo largo del tiempo, impulsado principalmente por la selección natural y la adaptación al entorno.",
            examples: "Ejemplos: Desarrollo de alas en aves, adaptación al clima, especiación."
        },
        ecosistema: {
            title: "🌍 Ecosistema",
            definition: "Comunidad de organismos vivos que interactúan entre sí y con su entorno físico, formando un sistema equilibrado.",
            examples: "Ejemplos: Bosque amazónico, arrecife de coral, pradera."
        },
        mitosis: {
            title: "🔄 Mitosis",
            definition: "Proceso de división celular que produce dos células hijas idénticas a la célula madre, utilizado para crecimiento y reparación tisular.",
            examples: "Ejemplos: Crecimiento corporal, renovación celular, reproducción asexual."
        },
        homeostasis: {
            title: "⚖️ Homeostasis",
            definition: "Capacidad de los organismos para mantener un equilibrio interno constante a pesar de cambios en el entorno externo.",
            examples: "Ejemplos: Regulación de temperatura corporal, balance de pH en sangre, control de azúcar en sangre."
        },
        biodiversidad: {
            title: "🌈 Biodiversidad",
            definition: "Variedad de vida en la Tierra, incluyendo la diversidad genética, de especies y de ecosistemas.",
            examples: "Ejemplos: Bosques tropicales, océanos, zonas polares."
        }
    };

    const termData = definitions[term];
    if (termData) {
        title.textContent = termData.title;
        definition.textContent = termData.definition;
        examples.innerHTML = `<h4>Ejemplos:</h4><p>${termData.examples}</p>`;
        modal.style.display = 'block';

        playSound('learn');
        createQuantumParticles(modal, '#ffd700', 15);
    }
}

// Función para cerrar el modal de definición
function closeDefinitionModal() {
    document.getElementById('definition-modal').style.display = 'none';
}

// Función para reproducir videos educativos
function playVideo(topic) {
    const videoUrls = {
        cells: "https://www.youtube.com/embed/URUJD5NEXC8",
        plants: "https://www.youtube.com/embed/3tqqiWdl_qc",
        animals: "https://www.youtube.com/embed/0ZGbIKd0XR8",
        human: "https://www.youtube.com/embed/Ojg_2VKoqOk",
        lab: "https://www.youtube.com/embed/8KpKCNTBlmg",
        ecosystems: "https://www.youtube.com/embed/r_8Nl0nzHXI"
    };

    const modal = document.getElementById('video-modal');
    const container = document.getElementById('video-container');
    container.innerHTML = `<iframe width="560" height="315" src="${videoUrls[topic] || videoUrls.cells}" frameborder="0" allowfullscreen></iframe>`;
    modal.style.display = 'block';

    playSound('video');
    createQuantumParticles(modal, '#ff69b4', 20);
}

// Función para mostrar video aleatorio
function showRandomVideo() {
    const topics = ['cells', 'plants', 'animals', 'human', 'lab', 'ecosystems'];
    const randomTopic = topics[Math.floor(Math.random() * topics.length)];
    playVideo(randomTopic);
}

// Función para cerrar modal de video
function closeVideoModal() {
    document.getElementById('video-modal').style.display = 'none';
    document.getElementById('video-container').innerHTML = '';
}

// Función para manejar tecla Enter en chat
function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Función para enviar mensaje al chatbot
function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    if (message) {
        addMessage('user', message);
        input.value = '';
        processChatMessage(message);
    }
}

// Función para agregar mensaje al chat
function addMessage(type, content) {
    const messages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    messageDiv.innerHTML = `
        <div class="message-avatar">${type === 'user' ? '👤' : '🤖'}</div>
        <div class="message-content">${content}</div>
    `;
    messages.appendChild(messageDiv);
    messages.scrollTop = messages.scrollHeight;
}

// Función para procesar mensaje del usuario
function processChatMessage(message) {
    const lowerMessage = message.toLowerCase();
    let response = '';

    // Respuestas basadas en palabras clave
    if (lowerMessage.includes('célula') || lowerMessage.includes('celula')) {
        response = '¡Las células son las unidades básicas de la vida! Todo ser vivo está hecho de células. ¿Quieres saber más sobre algún tipo específico de célula?';
    } else if (lowerMessage.includes('planta') || lowerMessage.includes('plantas')) {
        response = '¡Las plantas son increíbles! Convierten la luz del sol en energía mediante la fotosíntesis. ¿Te gustaría aprender sobre cómo crecen las plantas?';
    } else if (lowerMessage.includes('animal') || lowerMessage.includes('animales')) {
        response = '¡Hay millones de especies animales! Desde insectos diminutos hasta ballenas gigantes. ¿Qué animal te interesa más?';
    } else if (lowerMessage.includes('cuerpo') || lowerMessage.includes('humano')) {
        response = '¡Tu cuerpo es como una nave espacial avanzada! Tiene sistemas que trabajan en perfecta armonía. ¿Quieres saber sobre algún órgano específico?';
    } else if (lowerMessage.includes('adn') || lowerMessage.includes('gen')) {
        response = '¡El ADN es el código de la vida! Contiene toda la información genética heredada de tus padres. ¿Sabías que forma una doble hélice?';
    } else if (lowerMessage.includes('fotosíntesis')) {
        response = '¡La fotosíntesis es magia verde! Las plantas convierten luz solar en energía química y producen oxígeno. ¡Sin ella, no habría vida en la Tierra!';
    } else if (lowerMessage.includes('evolución')) {
        response = '¡La evolución es fascinante! Las especies cambian gradualmente a lo largo del tiempo para adaptarse mejor a su entorno. ¡Charles Darwin descubrió este proceso!';
    } else if (lowerMessage.includes('hola') || lowerMessage.includes('hi') || lowerMessage.includes('buenos')) {
        response = '¡Hola! Soy tu asistente biológico. ¿Qué te gustaría aprender sobre el mundo de la biología hoy?';
    } else if (lowerMessage.includes('gracias') || lowerMessage.includes('thank')) {
        response = '¡De nada! Siempre estoy aquí para ayudarte a explorar el fascinante universo de la biología. ¿Tienes más preguntas?';
    } else {
        response = '¡Esa es una pregunta interesante! La biología es un campo vasto y maravilloso. ¿Puedes ser más específico sobre qué tema te interesa? Por ejemplo: células, plantas, animales, cuerpo humano, evolución...';
    }

    setTimeout(() => {
        addMessage('bot', response);
        playSound('learn');
    }, 1000 + Math.random() * 1000);
}

// Función para preguntas rápidas
function askQuickQuestion(question) {
    document.getElementById('chat-input').value = question;
    sendMessage();
}

// Función para mostrar videos educativos
function showEducationalVideo(topic) {
    playVideo(topic);
}

// Agregar animaciones CSS adicionales avanzadas
const advancedStyle = document.createElement('style');
advancedStyle.textContent = `
    @keyframes shockwave {
        0% { width: 0px; height: 0px; opacity: 1; }
        100% { width: 200px; height: 200px; opacity: 0; }
    }

    @keyframes trailFade {
        0% { opacity: 1; transform: scale(1); }
        100% { opacity: 0; transform: scale(0); }
    }

    @keyframes confettiFall {
        0% { transform: translateY(-10px) rotate(0deg); }
        100% { transform: translateY(100vh) rotate(720deg); }
    }

    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }

    @keyframes hologram {
        0%, 100% { opacity: 1; filter: hue-rotate(0deg); }
        50% { opacity: 0.7; filter: hue-rotate(180deg); }
    }

    @keyframes evolve {
        0% { transform: scale(0.5) rotate(0deg); opacity: 0; }
        50% { transform: scale(1.2) rotate(180deg); opacity: 1; }
        100% { transform: scale(1) rotate(360deg); opacity: 1; }
    }

    @keyframes sunGlow {
        0%, 100% { box-shadow: 0 0 20px #ffd700; }
        50% { box-shadow: 0 0 40px #ffd700, 0 0 60px #ffd700; }
    }

    @keyframes scan {
        0% { top: 0; }
        100% { top: 100%; }
    }

    @keyframes particleFloat {
        0% { opacity: 1; transform: scale(0) translateY(0px); }
        50% { opacity: 0.8; transform: scale(1) translateY(-50px); }
        100% { opacity: 0; transform: scale(2) translateY(-100px); }
    }

    .animal-item, .habitat-zone, .chemical, .body-part {
        background: linear-gradient(45deg, #ffd700, #ffed4e);
        padding: 10px;
        margin: 5px;
        border-radius: 10px;
        cursor: pointer;
        transition: all 0.3s;
    }

    .animal-item:hover, .habitat-zone:hover, .chemical:hover, .body-part:hover {
        transform: scale(1.05);
        box-shadow: 0 0 10px rgba(255,215,0,0.5);
    }

    .gallery-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin: 20px 0;
    }

    .gallery-item {
        background: linear-gradient(45deg, #1a1a2e, #16213e);
        border: 2px solid #00ffff;
        border-radius: 15px;
        padding: 15px;
        text-align: center;
        cursor: pointer;
        transition: all 0.3s;
        box-shadow: 0 0 15px rgba(0,255,255,0.2);
    }

    .gallery-item:hover {
        transform: scale(1.05);
        box-shadow: 0 0 25px rgba(0,255,255,0.5);
    }

    .gallery-item img {
        width: 100%;
        height: 150px;
        object-fit: cover;
        border-radius: 10px;
        margin-bottom: 10px;
    }

    .modal {
        position: fixed;
        z-index: 1000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0,0,0,0.9);
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .modal-content {
        background: linear-gradient(45deg, #16213e, #0f0f23);
        border: 3px solid #00ffff;
        border-radius: 20px;
        padding: 20px;
        max-width: 80%;
        max-height: 80%;
        text-align: center;
        box-shadow: 0 0 50px rgba(0,255,255,0.5);
    }

    .close-modal {
        color: #ff69b4;
        float: right;
        font-size: 28px;
        font-weight: bold;
        cursor: pointer;
        margin-bottom: 10px;
    }

    .close-modal:hover {
        color: #ff1493;
    }

    #zoomed-image {
        max-width: 100%;
        max-height: 400px;
        border-radius: 10px;
        box-shadow: 0 0 20px rgba(0,255,255,0.3);
    }

    .glossary-search {
        margin: 20px 0;
        text-align: center;
    }

    .glossary-search input {
        padding: 10px;
        width: 300px;
        border: 2px solid #00ffff;
        border-radius: 25px;
        background: rgba(0,0,0,0.5);
        color: #ffffff;
        font-size: 16px;
        outline: none;
    }

    .glossary-search input:focus {
        border-color: #ff69b4;
        box-shadow: 0 0 10px rgba(255,105,180,0.5);
    }

    .glossary-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
        margin: 20px 0;
    }

    .glossary-term {
        background: linear-gradient(45deg, #1a1a2e, #16213e);
        border: 2px solid #ffd700;
        border-radius: 15px;
        padding: 15px;
        cursor: pointer;
        transition: all 0.3s;
        box-shadow: 0 0 15px rgba(255,215,0,0.2);
    }

    .glossary-term:hover {
        transform: scale(1.02);
        box-shadow: 0 0 25px rgba(255,215,0,0.5);
        border-color: #ff69b4;
    }

    .glossary-term h4 {
        margin: 0 0 10px 0;
        color: #ffd700;
    }

    .glossary-term p {
        margin: 0;
        color: #ffffff;
        font-size: 14px;
    }

    .video-modal {
        position: fixed;
        z-index: 1000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0,0,0,0.9);
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .video-modal-content {
        background: linear-gradient(45deg, #16213e, #0f0f23);
        border: 3px solid #00ffff;
        border-radius: 20px;
        padding: 20px;
        max-width: 90%;
        text-align: center;
        box-shadow: 0 0 50px rgba(0,255,255,0.5);
    }

    .close-video {
        color: #ff69b4;
        float: right;
        font-size: 28px;
        font-weight: bold;
        cursor: pointer;
        margin-bottom: 10px;
    }

    .close-video:hover {
        color: #ff1493;
    }

    @media (max-width: 768px) {
        .gallery-grid, .glossary-grid {
            grid-template-columns: 1fr;
        }

        .modal-content, .video-modal-content {
            max-width: 95%;
            padding: 15px;
        }

        .glossary-search input {
            width: 250px;
        }
    }
`;
document.head.appendChild(advancedStyle);
