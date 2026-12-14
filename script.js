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
    "Error: " + error.message;
        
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
// Voice to text feature
const micButton = document.getElementById("mic-button");

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    micButton.addEventListener("click", function() {
        recognition.start();
        micButton.textContent = "🔴";
        micButton.disabled = true;
    });

    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        userInput.value = transcript;
        userInput.focus();
    };

    recognition.onend = function() {
        micButton.textContent = "🎤";
        micButton.disabled = false;
    };

    recognition.onerror = function(event) {
        console.error("Voice error:", event.error);
        micButton.textContent = "🎤";
        micButton.disabled = false;
    };

} else {
    micButton.addEventListener("click", function() {
        alert("Voice typing is not supported in this browser. Try Google Chrome.");
    });
}
