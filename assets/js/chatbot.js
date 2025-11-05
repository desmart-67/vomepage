const sendBtn = document.getElementById('sendBtn');
const userInput = document.getElementById('userInput');
const chatBody = document.getElementById('chatBody');

// Example simple bot responses
const responses = new Map([
  // Greetings
  ['hello', "Hello! How can I help you today?"],
  ['hi', "Hi there! How can I assist you?"],
  ['hey', "Hey! What can I do for you?"],
  ['good morning', "Good morning! How are you today?"],
  ['good afternoon', "Good afternoon! How's it going?"],
  ['good evening', "Good evening! How can I help you?"],

  // How are you
  ['how are you', "I'm just a bot, but I'm doing great!"],
  ['how is your day', "I'm having a great day helping people like you!"],
  ['what\'s up', "Not much! Just chatting with you 😄"],

  // Name
  ['your name', "I am Vomepage Chatbot 🤖"],
  ['who are you', "I am your friendly Vomepage Chatbot 🤖"],

  // Bot capabilities
  ['what can you do', "I can chat with you, answer questions, and help you navigate this site."],
  ['help', "Sure! Ask me anything or tell me what you want to know."],
  ['support', "I am here to support you! What do you need?"],

  // Small talk / jokes
  ['tell me a joke', "Why did the computer go to the doctor? Because it caught a virus! 😂"],
  ['funny', "I can be funny! But mostly in a robot way 🤖"],

  // Farewell
  ['bye', "Goodbye! Have a great day!"],
  ['see you', "See you soon! Take care!"],
  ['good night', "Good night! Sleep well!"],

  // Thanks / gratitude
  ['thank you', "You're welcome!"],
  ['thanks', "No problem! Glad to help!"],

  // Repeated patterns (examples)
  ['who made you', "I was created by the Vompage developer team."],
  ['where are you from', "I live on this website, in the code!"],

  // Add more categories...
  // 1. Weather
  ['weather', "I can't check live weather yet, but it's always sunny in code!"],
  ['is it raining', "I hope not! I don't like getting wet 😅"],

  // 2. Tech questions
  ['javascript', "Ah, JavaScript! I can help with basic JS questions."],
  ['html', "HTML is the structure of web pages!"],

  // 3. Math
  ['what is 2+2', "2 + 2 = 4"],
  ['calculate 5*6', "5 * 6 = 30"],

  // 4. Time
  ['time', "I don't have a watch, but your device does!"],

  // 5. Location / directions
  ['where am i', "I can't see your location, but you're online 😉"],

  // 6. Greetings in other languages
  ['hola', "¡Hola! ¿Cómo estás?"],
  ['bonjour', "Bonjour! Comment ça va?"],
  ['hallo', "Hallo! Wie geht's?"],

  // 7. Random facts
  ['fact', "Did you know? Honey never spoils! 🍯"],

  // 8. Repetitions
  ['repeat after me', "Okay, I will repeat after you!"],

  // 9. Misc
  ['sing', "I can't sing yet, but I can chat with style! 🎵"],
  ['dance', "I wish I could dance, but my code is stuck in place 😅"],

  // 10. Generic fallback
  ['default', "Sorry, I didn't understand that."]
]);

// Function to get bot response
function botResponse(message) {
    message = message.toLowerCase();
    for (let [key, value] of responses) {
        if (message.includes(key)) return value;
    }
    return responses.get('default');
}


// Append message to chat
function appendMessage(text, className) {
    const msg = document.createElement('div');
    msg.classList.add('message', className);
    msg.textContent = text;
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight; // Auto scroll
}

// Send message
function sendMessage() {
    const text = userInput.value.trim();
    if (text === '') return;
    appendMessage(text, 'user');
    userInput.value = '';

    setTimeout(() => {
        const botMsg = botResponse(text);
        appendMessage(botMsg, 'bot');
    }, 500);
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') sendMessage();
});
