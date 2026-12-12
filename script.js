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

    return message;
}

// Send message to Gemini through our Vercel API
chatForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const text = userInput.value.trim();

    if (text === "") return;

    addMessage(text, "user");

    userInput.value = "";

    const loadingMessage = addMessage(
        "PRATHAM TALKS is thinking...",
        "bot"
    );

    const submitButton = chatForm.querySelector(
        'button[type="submit"], input[type="submit"]'
    );

    if (submitButton) submitButton.disabled = true;

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: text
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "AI request failed."
            );
        }

        loadingMessage.textContent =
            data.answer || "No response received.";

    } catch (error) {
        console.error("Chat error:", error);

        loadingMessage.textContent =
            "Sorry! I couldn't connect to Gemini. Please try again.";
    } finally {
        if (submitButton) submitButton.disabled = false;
        userInput.focus();
    }
});

// New Chat button
newChatButton.addEventListener("click", function() {
    chatArea.innerHTML = "";

    addMessage(
        "Hello! Welcome to PRATHAM TALKS. How can I help you?",
        "bot"
    );

    userInput.value = "";
    userInput.focus();
});
