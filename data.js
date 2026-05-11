// ==========================================
// 1. ARCANOS MAYORES
// ==========================================
const tarotCards = [
    { name: "El Loco", image: "https://upload.wikimedia.org/wikipedia/commons/9/90/RWS_Tarot_00_Fool.jpg", meanings: { amor: "Un nuevo comienzo emocionante. Atrévete a dar un salto de fe sin miedo al qué dirán.", trabajo: "Oportunidades inesperadas. Es momento de tomar riesgos creativos.", salud: "Gran vitalidad, pero cuidado con descuidos o imprudencias.", general: "Aventúrate hacia lo desconocido. Confía en el proceso." } },
    { name: "El Mago", image: "https://upload.wikimedia.org/wikipedia/commons/d/de/RWS_Tarot_01_Magician.jpg", meanings: { amor: "Tienes el poder de manifestar la relación que deseas. La comunicación será clave.", trabajo: "Habilidad y recursos a tu disposición. Tienes todo para triunfar.", salud: "Fuerte capacidad de recuperación y energía física.", general: "El poder de la creación está en tus manos. Actúa con voluntad." } },
    { name: "La Sacerdotisa", image: "https://upload.wikimedia.org/wikipedia/commons/8/88/RWS_Tarot_02_High_Priestess.jpg", meanings: { amor: "Hay sentimientos ocultos. Escucha tu intuición sobre esa persona.", trabajo: "No tomes decisiones precipitadas. Observa y confía en tu instinto.", salud: "Presta atención a los mensajes de tu cuerpo y hormonas.", general: "Misterio y sabiduría interior. Las respuestas ya están dentro de ti." } },
    { name: "La Emperatriz", image: "https://upload.wikimedia.org/wikipedia/commons/d/d2/RWS_Tarot_03_Empress.jpg", meanings: { amor: "Abundancia afectiva, pasión y posible crecimiento en la pareja.", trabajo: "Proyectos que florecen. Etapa de gran creatividad y beneficios.", salud: "Rejuvenecimiento, autocuidado y conexión con la naturaleza.", general: "Fertilidad en todos los sentidos. Cuida tus proyectos." } },
    { name: "El Emperador", image: "https://upload.wikimedia.org/wikipedia/commons/c/c3/RWS_Tarot_04_Emperor.jpg", meanings: { amor: "Relaciones estables. Se busca seguridad, protección y compromiso.", trabajo: "Liderazgo, estructura y éxito a través de la disciplina.", salud: "Salud robusta, pero mantén rutinas para evitar el estrés.", general: "Estabilidad, autoridad y control. Pon orden en tu vida." } },
    { name: "El Hierofante", image: "https://upload.wikimedia.org/wikipedia/commons/8/8d/RWS_Tarot_05_Hierophant.jpg", meanings: { amor: "Búsqueda de valores tradicionales, compromiso formal o bodas.", trabajo: "Trabajo en equipo, seguir las reglas y buscar consejo experto.", salud: "Recomendable buscar la opinión de medicina tradicional.", general: "Sabiduría compartida, tradiciones y aprendizaje guiado." } },
    { name: "Los Enamorados", image: "https://upload.wikimedia.org/wikipedia/commons/d/db/RWS_Tarot_06_Lovers.jpg", meanings: { amor: "Conexión profunda, almas gemelas y decisiones desde el corazón.", trabajo: "Asociaciones fructíferas o una decisión difícil entre dos caminos.", salud: "Sanación a través del amor propio y el equilibrio interior.", general: "Unión, armonía y elecciones cruciales en tu camino." } },
    { name: "El Carro", image: "https://upload.wikimedia.org/wikipedia/commons/9/9b/RWS_Tarot_07_Chariot.jpg", meanings: { amor: "Avanza con determinación. Superación de obstáculos en pareja.", trabajo: "Éxito profesional logrado por tu propio esfuerzo y enfoque.", salud: "Rápida recuperación. Mantente activo.", general: "Victoria, control sobre fuerzas opuestas y avance rápido." } },
    { name: "La Fuerza", image: "https://upload.wikimedia.org/wikipedia/commons/f/f5/RWS_Tarot_08_Strength.jpg", meanings: { amor: "Pasión controlada, paciencia y comprensión mutua.", trabajo: "Afrontarás retos con valentía y persuasión suave.", salud: "Vitalidad y victoria sobre enfermedades o malos hábitos.", general: "Coraje, compasión y dominio de tus instintos." } },
    { name: "El Ermitaño", image: "https://upload.wikimedia.org/wikipedia/commons/4/4d/RWS_Tarot_09_Hermit.jpg", meanings: { amor: "Necesidad de espacio personal o amor propio antes de amar a otro.", trabajo: "Pausa para reevaluar metas. Éxito en trabajos solitarios.", salud: "Descanso necesario. Aislarte un poco te ayudará a recuperar energía.", general: "Búsqueda interior, sabiduría y paciencia." } },
    { name: "La Rueda de la Fortuna", image: "https://upload.wikimedia.org/wikipedia/commons/3/3c/RWS_Tarot_10_Wheel_of_Fortune.jpg", meanings: { amor: "Cambios de ciclo. Alguien del pasado podría volver.", trabajo: "Altibajos que finalmente te favorecen. Golpe de suerte.", salud: "Fluctuaciones. Recuerda que todo es temporal.", general: "El karma y el destino están en movimiento. Acepta los cambios." } },
    { name: "La Justicia", image: "https://upload.wikimedia.org/wikipedia/commons/e/e0/RWS_Tarot_11_Justice.jpg", meanings: { amor: "Equilibrio, honestidad. Lo que siembras, cosechas.", trabajo: "Contratos justos, temas legales que se resuelven a tu favor.", salud: "Necesidad de equilibrar tu estilo de vida (dieta, sueño).", general: "Equidad, verdad y la ley de causa y efecto en acción." } },
    { name: "El Colgado", image: "https://upload.wikimedia.org/wikipedia/commons/2/2b/RWS_Tarot_12_Hanged_Man.jpg", meanings: { amor: "Sacrificio voluntario, ver las cosas desde otra perspectiva.", trabajo: "Estancamiento temporal necesario. Mira el problema desde otro ángulo.", salud: "Pausa obligada. Tu cuerpo te pide detenerte para sanar.", general: "Suspensión, rendición y cambio de punto de vista." } },
    { name: "La Muerte", image: "https://upload.wikimedia.org/wikipedia/commons/d/d7/RWS_Tarot_13_Death.jpg", meanings: { amor: "Transformación profunda. Fin de una etapa para renacer.", trabajo: "Cierre de un ciclo laboral para dar paso a algo nuevo.", salud: "Renovación física. Dejar atrás hábitos tóxicos.", general: "Metamorfosis, finales necesarios y un nuevo comienzo." } },
    { name: "La Templanza", image: "https://upload.wikimedia.org/wikipedia/commons/f/f8/RWS_Tarot_14_Temperance.jpg", meanings: { amor: "Paz, paciencia y fusión armoniosa. Relación equilibrada.", trabajo: "Gestión equilibrada. Buen momento para negociar.", salud: "Sanación profunda. Evita los extremos.", general: "Moderación, alquimia y encontrar el equilibrio." } },
    { name: "El Diablo", image: "https://upload.wikimedia.org/wikipedia/commons/5/55/RWS_Tarot_15_Devil.jpg", meanings: { amor: "Pasiones desbordadas, apegos tóxicos o conexión limitante.", trabajo: "Ambición material, cuidado con engaños o deudas.", salud: "Cuidado con adicciones, excesos o estrés que te encadena.", general: "Liberación de cadenas. Enfrenta tus sombras ocultas." } },
    { name: "La Torre", image: "https://upload.wikimedia.org/wikipedia/commons/5/53/RWS_Tarot_16_Tower.jpg", meanings: { amor: "Revelaciones repentinas. Crisis que destruye falsas bases.", trabajo: "Cambios drásticos e inesperados. Reconstrucción necesaria.", salud: "Atención a crisis de estrés. Cuidado repentino requerido.", general: "Destrucción de falsas estructuras. Un despertar brusco." } },
    { name: "La Estrella", image: "https://upload.wikimedia.org/wikipedia/commons/d/db/RWS_Tarot_17_Star.jpg", meanings: { amor: "Esperanza renovada, fe en el amor y sanación.", trabajo: "Inspiración, reconocimiento y un futuro brillante.", salud: "Sanación milagrosa, paz mental y renovación de energía.", general: "Inspiración, fe y conexión divina. El universo te guía." } },
    { name: "La Luna", image: "https://upload.wikimedia.org/wikipedia/commons/7/7f/RWS_Tarot_18_Moon.jpg", meanings: { amor: "Inseguridades, ilusiones. No todo es lo que parece.", trabajo: "Incertidumbre o confusión laboral. Confía en tu intuición.", salud: "Atención a la salud mental, ansiedad o problemas de sueño.", general: "Ilusiones, miedos subconscientes y tu intuición." } },
    { name: "El Sol", image: "https://upload.wikimedia.org/wikipedia/commons/1/17/RWS_Tarot_19_Sun.jpg", meanings: { amor: "Felicidad radiante, éxito, claridad y calidez humana.", trabajo: "Éxito absoluto, reconocimiento y abundancia.", salud: "Vitalidad inmejorable, recuperación y alegría de vivir.", general: "Alegría, éxito y vitalidad. Todo se ilumina." } },
    { name: "El Juicio", image: "https://upload.wikimedia.org/wikipedia/commons/d/dd/RWS_Tarot_20_Judgement.jpg", meanings: { amor: "Perdón, reconciliación o decisión final importante.", trabajo: "Cosecharás lo sembrado. Llamado a tu verdadera vocación.", salud: "Resurgir. Gran cambio de hábitos que te devuelve la vida.", general: "Despertar, renacimiento y cumplir tu propósito." } },
    { name: "El Mundo", image: "https://upload.wikimedia.org/wikipedia/commons/f/ff/RWS_Tarot_21_World.jpg", meanings: { amor: "Plenitud amorosa, metas cumplidas juntos.", trabajo: "Finalización exitosa de un proyecto y recompensas.", salud: "Salud total, integridad y armonía con tu cuerpo.", general: "Realización completa, cierre de ciclo exitoso. Lo lograste." } }
];

// ==========================================
// 2. GENERADOR DE ARCANOS MENORES 
// ==========================================
// Usamos el prefijo en inglés que utiliza Wikimedia Commons
const suits = [
    { name: "Copas", prefix: "Cups", theme_amor: "emociones, romance y conexiones profundas", theme_trabajo: "relaciones laborales y creatividad", theme_salud: "salud emocional y fluidos corporales", theme_general: "sentimientos, intuición y relaciones" },
    { name: "Oros", prefix: "Pents", theme_amor: "estabilidad a largo plazo y compromisos prácticos", theme_trabajo: "finanzas, inversiones y frutos tangibles", theme_salud: "el cuerpo físico, dieta y bienestar material", theme_general: "dinero, hogar, cuerpo y resultados palpables" },
    { name: "Espadas", prefix: "Swords", theme_amor: "comunicación, conflictos mentales o verdades duras", theme_trabajo: "estrategia, intelecto, desafíos y cortes necesarios", theme_salud: "salud mental, estrés y necesidad de descanso mental", theme_general: "pensamientos, palabras, verdades y conflictos" },
    { name: "Bastos", prefix: "Wands", theme_amor: "pasión ardiente, iniciativa y aventura compartida", theme_trabajo: "nuevos proyectos, ambición, energía y liderazgo", theme_salud: "energía vital, metabolismo y actividad física", theme_general: "acción, fuego interior, voluntad y movimiento" }
];

const ranks = [
    { name: "As de", effect: "Un nuevo comienzo puro lleno de potencial en" },
    { name: "Dos de", effect: "Dualidad, decisiones y la búsqueda de equilibrio en" },
    { name: "Tres de", effect: "Crecimiento, colaboración y los primeros resultados positivos en" },
    { name: "Cuatro de", effect: "Estabilidad, consolidación y a veces necesidad de descanso en" },
    { name: "Cinco de", effect: "Desafíos, pérdidas temporales o conflictos que superar en" },
    { name: "Seis de", effect: "Armonía restaurada, ayuda mutua y buenos recuerdos en" },
    { name: "Siete de", effect: "Evaluación, paciencia y defensa de tus posiciones en" },
    { name: "Ocho de", effect: "Movimiento rápido, dedicación continua y acción inminente en" },
    { name: "Nueve de", effect: "Culminación, independencia y la etapa final de un ciclo en" },
    { name: "Diez de", effect: "Cierre definitivo, abundancia máxima o sobrecarga total en" },
    { name: "Sota de", effect: "Noticias frescas, curiosidad y una actitud joven hacia" },
    { name: "Caballo de", effect: "Movimiento brusco, enfoque y energía impulsiva aplicada a" },
    { name: "Reina de", effect: "Dominio interior, nutrición y madurez aplicada a" },
    { name: "Rey de", effect: "Autoridad externa, liderazgo y control absoluto sobre" }
];

suits.forEach(suit => {
    ranks.forEach((rank, index) => {
        const cardName = `${rank.name} ${suit.name}`;
        let cardNumber = index + 1;
        let numberString = cardNumber < 10 ? "0" + cardNumber : cardNumber.toString();
        
        // La ruta infalible de Wikimedia (Special:FilePath redirige automáticamente al archivo exacto)
        const imageUrl = `https://commons.wikimedia.org/wiki/Special:FilePath/${suit.prefix}${numberString}.jpg`;

        const meanings = {
            amor: `${rank.effect} temas de ${suit.theme_amor}.`,
            trabajo: `${rank.effect} tu vida profesional, destacando ${suit.theme_trabajo}.`,
            salud: `En tu bienestar, marca ${rank.effect.toLowerCase()} relación con tu ${suit.theme_salud}.`,
            general: `${rank.effect} aspectos de ${suit.theme_general}.`
        };

        tarotCards.push({
            name: cardName,
            image: imageUrl,
            meanings: meanings
        });
    });
});