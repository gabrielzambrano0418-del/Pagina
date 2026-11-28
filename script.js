document.addEventListener('DOMContentLoaded', () => {
    const chatHeader = document.getElementById('chatHeader');
    const chatBody = document.getElementById('chatBody');
    const toggleIcon = document.getElementById('toggleIcon');
    
    const botForm = document.getElementById('botForm');
    const chatSuggestions = document.getElementById('chatSuggestions');
    const chatInputArea = document.getElementById('chatInputArea');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');

    let isChatOpen = true;
    let isUnlocked = false;
    let visitorData = {};

    // 1. Abrir o minimizar el asistente
    chatHeader.addEventListener('click', () => {
        isChatOpen = !isChatOpen;
        
        if (isChatOpen) {
            chatBody.classList.remove('hidden');
            if (isUnlocked) {
                chatSuggestions.classList.remove('hidden');
                chatInputArea.classList.remove('hidden');
            }
            toggleIcon.textContent = '▼';
        } else {
            chatBody.classList.add('hidden');
            chatSuggestions.classList.add('hidden');
            chatInputArea.classList.add('hidden');
            toggleIcon.textContent = '▲';
        }
    });

    // 2. Procesar el envío del formulario
    botForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita que la página se recargue

        // Capturar los valores
        visitorData = {
            nombre: document.getElementById('regNombre').value.trim(),
            telefono: document.getElementById('regTelefono').value.trim(),
            correo: document.getElementById('regCorreo').value.trim(),
            edad: document.getElementById('regEdad').value.trim()
        };

        // Ocultar el formulario y desbloquear el chat
        botForm.classList.add('hidden');
        chatSuggestions.classList.remove('hidden');
        chatInputArea.classList.remove('hidden');
        isUnlocked = true;

        // Mostrar confirmación e información de Gabriel
        appendMessage(
            `✅ <strong>¡Datos registrados con éxito!</strong><br>
            • <strong>Visitante:</strong> ${visitorData.nombre} (${visitorData.edad} años)<br>
            • <strong>Contacto:</strong> ${visitorData.telefono} | ${visitorData.correo}`,
            'user-msg'
        );

        setTimeout(() => {
            appendMessage(
                `¡Gracias, <strong>${visitorData.nombre}</strong>! Ya tienes acceso completo.<br><br>
                Te presento a <strong>Gabriel Zambrano Ramírez Alexander</strong>:<br>
                🎓 <strong>Universidad:</strong> UNEFA<br>
                💻 <strong>Carrera:</strong> Programación<br>
                🎂 <strong>Edad:</strong> 19 años<br>
                🚀 <strong>Experiencia:</strong> 2 años desarrollando software.<br><br>
                ¿Qué más te gustaría saber sobre él?`,
                'bot-msg'
            );
        }, 400);
    });

    // 3. Enviar mensajes desde el chat
    function sendMessage() {
        const text = userInput.value.trim();
        if (text === '') return;

        appendMessage(text, 'user-msg');
        userInput.value = '';

        setTimeout(() => {
            const reply = getBotResponse(text.toLowerCase());
            appendMessage(reply, 'bot-msg');
        }, 400);
    }

    sendBtn.addEventListener('click', sendMessage);
    
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // 4. Botones de preguntas rápidas
    const suggestionButtons = chatSuggestions.querySelectorAll('button');
    suggestionButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            userInput.value = btn.getAttribute('data-q');
            sendMessage();
        });
    });

    // 5. Respuestas inteligentes del bot
    function getBotResponse(input) {
        if (input.includes('nombre') || input.includes('quien') || input.includes('quién')) {
            return 'Su nombre completo es <strong>Gabriel Zambrano Ramírez Alexander</strong>.';
        } 
        else if (input.includes('unefa') || input.includes('universidad') || input.includes('estudia') || input.includes('carrera')) {
            return 'Actualmente estudia <strong>Programación</strong> en la universidad <strong>UNEFA</strong>.';
        } 
        else if (input.includes('experiencia') || input.includes('trabajo') || input.includes('años de')) {
            return 'Gabriel cuenta con <strong>2 años de experiencia</strong> en el área de programación.';
        } 
        else if (input.includes('edad') || input.includes('años tiene')) {
            return 'Gabriel tiene <strong>19 años</strong> de edad.';
        } 
        else {
            return `Hola <strong>${visitorData.nombre}</strong>. Recuerda que <strong>Gabriel Zambrano Ramírez Alexander</strong> tiene 19 años, estudia <strong>Programación en la UNEFA</strong> y cuenta con <strong>2 años de experiencia</strong>. Usa los botones de abajo para consultar más rápido.`;
        }
    }

    // 6. Función para agregar mensajes al historial
    function appendMessage(htmlText, className) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${className}`;
        msgDiv.innerHTML = htmlText;
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }
});
            
