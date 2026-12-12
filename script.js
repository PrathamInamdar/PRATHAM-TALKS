const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chatArea = document.getElementById("chat-area");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const message = input.value.trim();

    if (message === "") return;

    const userMessage = document.createElement("div");
    userMessage.className = "message user";
    userMessage.textContent = message;
    chatArea.appendChild(userMessage);

    input.value = "";

    const botMessage = document.createElement("div");
    botMessage.className = "message bot";
    botMessage.textContent = "Hello! PRATHAM TALKS is working in demo mode.";
    chatArea.appendChild(botMessage);

    chatArea.scrollTop = chatArea.scrollHeight;
});
