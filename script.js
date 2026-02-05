// Configuración del juego
const plants = ['🌱', '🌵', '🌻', '🌿', '🌷', '🍄', '🌹', '🌾', '🌺', '🪴', '🌸', '💐'];
const messages = [
    "Sembrando cariño...", 
    "Regando con besos...", 
    "Creciendo juntos...", 
    "¡Cumpliendo nuestras metas!", 
    "Floreciendo nuestros momentos...",
    "Amandonos cada día...",
    "Resolviendo cada problema...",
    "Fortaleciendo nuestras raíces...", 
    "Cosechando a Fami..."
];

let clickCount = 0;
const clicksNeeded = 10; // Número de clics para ganar

// Elementos del DOM
const waterBtn = document.getElementById('water-btn');
const progressFill = document.getElementById('progress-fill');
const gameText = document.getElementById('game-text');
const growthArea = document.getElementById('growth-area');
const gameStage = document.getElementById('game-stage');
const proposalStage = document.getElementById('proposal-stage');
const btnNo = document.getElementById('btn-no');
const btnYes = document.getElementById('btn-yes');

// 1. Lógica del Minijuego
waterBtn.addEventListener('click', () => {
    clickCount++;
    
    // Actualizar barra de progreso
    const progress = (clickCount / clicksNeeded) * 100;
    progressFill.style.width = `${progress}%`;

    // Añadir una planta aleatoria
    const randomPlant = plants[Math.floor(Math.random() * plants.length)];
    const plantElement = document.createElement('div');
    plantElement.classList.add('growing-flower');
    plantElement.textContent = randomPlant;
    
    // Posición aleatoria ligera para dar volumen
    plantElement.style.transform = `rotate(${Math.random() * 40 - 20}deg)`;
    
    growthArea.appendChild(plantElement);

    // Animación de "brote" (pequeño retraso para que CSS active la transición)
    setTimeout(() => {
        plantElement.classList.add('bloomed');
    }, 50);

    // Cambiar texto aleatorio
    if (clickCount < clicksNeeded) {
        gameText.textContent = messages[Math.floor(Math.random() * messages.length)];
    }

    // Condición de victoria
    if (clickCount >= clicksNeeded) {
        endGame();
    }
});

function endGame() {
    gameText.textContent = "¡Ha florecido! 🌸";
    waterBtn.disabled = true;
    
    setTimeout(() => {
        gameStage.style.opacity = '0';
        setTimeout(() => {
            gameStage.style.display = 'none';
            proposalStage.classList.remove('hidden');
        }, 500); // Espera a que termine la transición
    }, 1000);
}

// 2. Lógica del Botón "No" (Desaparición Instantánea)
// Usamos 'mouseenter' para detectar cuando el cursor entra al área del botón
btnNo.addEventListener('mouseenter', () => {
    // Opción 1: Desaparece visualmente
    btnNo.style.opacity = '0';
    
    // Opción 2: Deja de ser interactuable inmediatamente
    btnNo.style.pointerEvents = 'none';
    
    // (Opcional) Si quieres que desaparezca del flujo del documento:
    // btnNo.style.display = 'none'; 
});

// 3. Celebración "Sí"
btnYes.addEventListener('click', () => {
    document.body.innerHTML = `
        <div style="text-align:center; color: #1b4332;">
            <h1 style="font-size: 4rem; font-family: 'Dancing Script'">¡Te Amo tanto mi Cami! ❤️</h1>
            <p style="font-size: 1.5rem">Nos vemos el 14 de febrero 🌻</p>
            <div style="font-size: 5rem; margin-top: 20px;">👩‍❤️‍💋‍👨</div>
        </div>
    `;
    
    // Lanzar confeti de flores infinito
    setInterval(createFlowerRain, 100);
    document.body.style.backgroundColor = "#ffc2d1";
});

function createFlowerRain() {
    const flower = document.createElement('div');
    flower.innerText = plants[Math.floor(Math.random() * plants.length)];
    flower.style.position = 'fixed';
    flower.style.left = Math.random() * 100 + 'vw';
    flower.style.top = '-50px';
    flower.style.fontSize = Math.random() * 30 + 20 + 'px';
    flower.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
    document.body.appendChild(flower);

    setTimeout(() => {
        flower.remove();
    }, 5000);
}

// Estilo para la lluvia de flores final (inyectado dinámicamente)
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes fall {
    to { transform: translateY(110vh) rotate(360deg); }
}
`;
document.head.appendChild(styleSheet);