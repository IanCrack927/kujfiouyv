const topicTitles = {
    amor: "Lectura sobre Amor y Relaciones ❤️",
    trabajo: "Lectura sobre Trabajo y Dinero 💼",
    salud: "Lectura sobre Salud y Bienestar 🌿",
    general: "Lectura de Destino General ✨"
};

// Variable para recordar qué tema estamos consultando
let currentTopic = "";

function startReading(topic) {
    currentTopic = topic; // Guardamos el tema
    
    // Ocultar menú
    document.getElementById('menu-section').style.display = 'none';
    document.getElementById('main-subtitle').style.display = 'none';
    
    // Preparar tablero
    const readingSection = document.getElementById('reading-section');
    const readingTitle = document.getElementById('reading-title');
    const board = document.getElementById('cards-board');
    
    readingSection.style.display = 'block';
    readingTitle.textContent = topicTitles[topic];
    board.innerHTML = ""; // Limpiamos cartas anteriores
    document.getElementById('summary-box').style.display = 'none';

    // Elegir 7 cartas únicas
    let selectedCards = [];
    let availableCards = [...tarotCards]; 

    for (let i = 0; i < 7; i++) {
        const randomIndex = Math.floor(Math.random() * availableCards.length);
        selectedCards.push(availableCards.splice(randomIndex, 1)[0]);
    }

    // Mostrar las cartas UNA A UNA con 1 segundo de diferencia (1000ms)
    selectedCards.forEach((card, index) => {
        setTimeout(() => {
            renderCard(card, topic, board);
            
            // Hacemos que la pantalla baje sola acompañando a las cartas
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
            
            // Si es la última carta, mostramos el resumen un poquito después
            if (index === 6) {
                setTimeout(() => showSummary(selectedCards, topic), 1500);
            }
        }, index * 1000); // <-- 1000ms = 1 segundo por carta
    });
}

// Nueva función para repetir la lectura usando el mismo tema
function repeatReading() {
    // Hace scroll automático hacia arriba para ver caer las cartas desde cero
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Le damos medio segundo para que suba antes de empezar a tirar cartas nuevas
    setTimeout(() => {
        startReading(currentTopic);
    }, 500);
}

function renderCard(card, topic, boardElement) {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'card-item fade-in-up';
    
    const fallbackText = encodeURIComponent(card.name);
    const fallbackUrl = `https://placehold.co/200x350/1a0b2e/d4af37?text=${fallbackText}&font=playfair-display`;
    
    cardDiv.innerHTML = `
        <img src="${card.image}" alt="${card.name}" onerror="this.src='${fallbackUrl}'">
        <h3>${card.name}</h3>
        <p>${card.meanings[topic]}</p>
    `;
    
    boardElement.appendChild(cardDiv);
}

function showSummary(cards, topic) {
    const summaryBox = document.getElementById('summary-box');
    const summaryText = document.getElementById('summary-text');
    
    const firstCard = cards[0];
    const lastCard = cards[6]; 

    let resumen = `Las cartas indican que tu camino actual está fuertemente influenciado por la energía de <strong>${firstCard.name}</strong>, marcando el origen de tu situación actual. `;
    resumen += `A medida que avanzas por este sendero, el oráculo sugiere que tu desenlace o consejo principal viene de la mano de <strong>${lastCard.name}</strong>. `;
    resumen += `Concéntrate en este último mensaje: <em>"${lastCard.meanings[topic]}"</em>`;

    summaryText.innerHTML = resumen;
    summaryBox.style.display = 'block';
    
    summaryBox.scrollIntoView({ behavior: 'smooth' });
}

function resetApp() {
    document.getElementById('reading-section').style.display = 'none';
    document.getElementById('summary-box').style.display = 'none';
    document.getElementById('cards-board').innerHTML = '';
    
    document.getElementById('menu-section').style.display = 'block';
    document.getElementById('main-subtitle').style.display = 'block';
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}