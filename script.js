const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatArea = document.getElementById("chat-area");
const newChatButton = document.getElementById("new-chat");

function addMessage(role, message, save = true) {
    const messageDiv = document.createElement("div");

    messageDiv.className =
        role === "user" ? "message user" : "message bot";

    messageDiv.textContent = message;
    chatArea.appendChild(messageDiv);

    if (save) {
        saveChatMessage(role, message);
    }

    chatArea.scrollTop = chatArea.scrollHeight;
}

function showWelcome() {
    if (chatArea.children.length === 0) {
        addMessage(
            "bot",
            "Hello! Welcome to PRATHAM TALKS. How can I help you today?",
            false
        );
    }
}

chatForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const message = userInput.value.trim();
    if (!message) return;

    addMessage("user", message);
    userInput.value = "";

    setTimeout(function() {
        addMessage(
            "bot",
            "Thanks for your message! I'm currently running in demo mode. Real AI connection is coming soon."
        );
    }, 1000);
});

newChatButton.addEventListener("click", function() {
    clearChatHistory();
    showWelcome();
});

loadChatHistory();
showWelcome();
