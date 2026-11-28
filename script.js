const chatBody = document.getElementById('chatBody');
const userInput = document.getElementById('userInput');
const chatSuggestions = document.getElementById('chatSuggestions');

let isChatOpen = true;

// Control del flujo del formulario dentro del bot
// Pasos: 0 = Nombre, 1 = Teléfono, 2 = Correo, 3 = Edad, 4 = Desbloqueado
let formStep = 0; 
let visitorData = {
    nombre: '',
    telefono: '',
    correo: '',
    edad: ''
};

// Mensaje inicial al cargar la página
window.onload = () => {
    appendMessage(
        "¡Hola! Soy el asistente virtual de <strong>Gabriel Zambrano Ramírez Alexander</strong>. Antes de brindarte información sobre él, necesito registrar tus datos.<br><br>Por favor, dime tu <strong>nombre completo</strong>:",
        "bot-msg"
    );
    userInput.placeholder = "Escribe tu nombre...";
};

// Minimizar o abrir chat
function toggleChat() {
    const inputArea = document.getElementById('chatInputArea');
    const icon = document.getElementById('toggleIcon');

    isChatOpen = !isChatOpen;
    chatBody.style.display = isChatOpen ? 'flex' : 'none';
    inputArea.style.display = isChatOpen ? 'flex' : 'none';
    
    if (formStep === 4) {
        chatSuggestions.style.display = isChatOpen ? 'flex' : 'none';
    }
    
    icon.textContent = isChatOpen ? '▼' : '▲';
}

// Enviar con tecla Enter
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        processUserInput();
    }
}

// Botones de preguntas rápidas
function sendQuickMessage(text) {
    userInput.value = text;
    processUserInput();
}

// Procesar entrada del usuario (Formulario o Chat libre)
function processUserInput() {
    const text = userInput.value.trim();
    if (text === '') return;

    appendMessage(text, 'user-msg');
    userInput.value = '';

    setTimeout(() => {
        if (formStep < 4) {
            handleFormRegistration(text);
        } else {
            const reply = getBotResponse(text.toLowerCase());
            appendMessage(reply, 'bot-msg');
        }
    }, 450);
}

// Lógica paso a paso para rellenar el formulario antes de dar acceso
function handleFormRegistration(input) {
    if (formStep === 0) {
        // Guardar Nombre
        visitorData.nombre = input;
        formStep = 1;
        userInput.placeholder = "Ej: 0414-1234567";
        appendMessage(`Mucho gusto, <strong>${visitorData.nombre}</strong>. Ahora ingresa tu <strong>número de teléfono</strong>:`, 'bot-msg');
    } 
    else if (formStep === 1) {
        // Validar que tenga al menos 7 dígitos
        const phoneDigits = input.replace(/\D/g, '');
        if (phoneDigits.length < 7) {
            appendMessage("⚠️ Por favor, ingresa un <strong>número de teléfono válido</strong> (mínimo 7 dígitos):", 'bot-msg');
            return;
        }
        visitorData.telefono = input;
        formStep = 2;
        userInput.placeholder = "Ej: correo@ejemplo.com";
        appendMessage("Perfecto. Ahora escribe tu <strong>correo electrónico</strong>:", 'bot-msg');
    } 
    else if (formStep === 2) {
        // Validación básica de correo
        if (!input.includes('@') || !input.includes('.')) {
            appendMessage("⚠️ El formato no parece válido. Ingresa un <strong>correo electrónico correcto</strong>:", 'bot-msg');
            return;
        }
        visitorData.correo = input;
        formStep = 3;
        userInput.placeholder = "Ej: 20";
        appendMessage("Por último, ¿cuál es tu <strong>edad</strong>?", 'bot-msg');
    } 
    else if (formStep === 3) {
        // Validar edad numérica
        const age = parseInt(input);
        if (isNaN(age) || age < 1 || age > 120) {
            appendMessage("⚠️ Por favor, escribe una <strong>edad válida en números</strong>:", 'bot-msg');
            return;
        }
        visitorData.edad = age;
        formStep = 4; // Formulario completado
        
        // Desbloquear chat y sugerencias
        userInput.placeholder = "Pregúntame sobre Gabriel...";
        chatSuggestions.classList.remove('hidden');

        appendMessage(
            `✅ <strong>¡Registro completado!</strong><br>
            • <strong>Nombre:</strong> ${visitorData.nombre}<br>
            • <strong>Teléfono:</strong> ${visitorData.telefono}<br>
            • <strong>Correo:</strong> ${visitorData.correo}<br>
            • <strong>Edad:</strong> ${visitorData.edad} años<br><br>
            Ya tienes acceso. Te cuento que <strong>Gabriel Zambrano Ramírez Alexander</strong> tiene <strong>19 años</strong>, estudia <strong>Programación</strong> en la <strong>UNEFA</strong> y tiene <strong>2 años de experiencia</strong>. ¿Qué deseas consultar?`,
            'bot-msg'
        );
    }
}

// Respuestas del bot una vez desbloqueado el formulario
function getBotResponse(input) {
    if (input.includes('nombre') || input.includes('quien') || input.includes('quién')) {
        return 'Su nombre completo es <strong>Gabriel Zambrano Ramírez Alexander</strong>.';
    } 
    else if (input.includes('unefa') || input.includes('universidad') || input.includes('estudia') || input.includes('carrera')) {
        return 'Gabriel estudia la carrera de <strong>Programación</strong> en la universidad <strong>UNEFA</strong>.';
    } 
    else if (input.includes('experiencia') || input.includes('años de') || input.includes('trabajo')) {
        return 'Cuenta con <strong>2 años de experiencia</strong> en programación y desarrollo.';
    } 
    else if (input.includes('edad') || input.includes('años tiene')) {
        return 'Gabriel tiene <strong>19 años</strong> de edad.';
    } 
    else if (input.includes('hola') || input.includes('gracias')) {
        return `¡A la orden, ${visitorData.nombre}! Si necesitas saber más sobre los estudios en la UNEFA o la experiencia de Gabriel, solo pregunta.`;
    } 
    else {
        return `Gracias por tu consulta, ${visitorData.nombre}. Recuerda que <strong>Gabriel Zambrano Ramírez Alexander</strong> (19 años) estudia <strong>Programación en la UNEFA</strong> y posee <strong>2 años de experiencia</strong>. Usa los botones de abajo o pregúntame sobre su edad, universidad o experiencia.`;
    }
}

// Función auxiliar para dibujar mensajes en el chat
function appendMessage(htmlText, className) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${className}`;
    msgDiv.innerHTML = htmlText;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}
  
