const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatArea = document.getElementById("chat-area");
const newChatButton = document.getElementById("new-chat");

function addMessage(text, sender) {
    const message = document.createElement("div");

    message.classList.add("message");
    message.classList.add(sender);

    message.textContent = text;
    chatArea.appendChild(message);

    chatArea.scrollTop = chatArea.scrollHeight;
}

chatForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = userInput.value.trim();

    if (text === "") return;

    addMessage(text, "user");

    userInput.value = "";

    setTimeout(function() {
        addMessage(
            "Hello! Welcome to PRATHAM TALKS. I'm currently in demo mode. Real AI connection is coming soon!",
            "bot"
        );
    }, 700);
});

newChatButton.addEventListener("click", function() {
    chatArea.innerHTML = "";

    addMessage(
        "Hello! Welcome to PRATHAM TALKS. How can I help you?",
        "bot"
    );
});
