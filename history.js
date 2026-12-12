const HISTORY_KEY = "pratham_talks_history";

// Get saved chats
function getChatHistory() {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
}

// Save a message
function saveChatMessage(role, message) {
    const history = getChatHistory();

    history.push({
        role: role,
        message: message,
        time: new Date().toISOString()
    });

    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

// Display saved messages
function loadChatHistory() {
    const history = getChatHistory();
    const chatArea = document.getElementById("chat-area");

    if (!chatArea) return;

    chatArea.innerHTML = "";

    history.forEach(item => {
        const messageDiv = document.createElement("div");
        messageDiv.className =
            item.role === "user" ? "message user" : "message bot";

        messageDiv.textContent = item.message;
        chatArea.appendChild(messageDiv);
    });

    chatArea.scrollTop = chatArea.scrollHeight;
}

// Start a new chat
function clearChatHistory() {
    localStorage.removeItem(HISTORY_KEY);

    const chatArea = document.getElementById("chat-area");
    if (chatArea) chatArea.innerHTML = "";
}
