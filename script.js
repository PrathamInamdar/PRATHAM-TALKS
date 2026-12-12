const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatArea = document.getElementById("chat-area");
const newChatButton = document.getElementById("new-chat");

function addMessage(role, message) {
    const messageDiv = document.createElement("div");

    messageDiv.className =
        role === "user" ? "message user" : "message bot";

    messageDiv.textContent = message;
    chatArea.appendChild(messageDiv);

    saveChatMessage(role, message);

    chatArea.scrollTop = chatArea.scrollHeight;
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
            "Hello! Welcome to PRATHAM TALKS. This is a demo response. Real AI connection is coming soon!"
        );
    }, 1000);
});

newChatButton.addEventListener("click", function() {
    clearChatHistory();
});

loadChatHistory();
