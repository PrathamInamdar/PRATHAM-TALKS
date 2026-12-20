const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatArea = document.getElementById("chat-area");
const newChatButton = document.getElementById("new-chat");

const micButton = document.getElementById("mic-button");
const imageButton = document.getElementById("image-button");
const imageInput = document.getElementById("image-input");

// Stores the selected image until it is sent
let selectedImage = null;

function addMessage(text, sender) {
    const message = document.createElement("div");

    message.classList.add("message", sender);
    message.textContent = text;

    chatArea.appendChild(message);
    chatArea.scrollTop = chatArea.scrollHeight;

    return message;
}

// Display selected image in chat
function displayImage(dataUrl) {
    const imageMessage = document.createElement("div");
    imageMessage.classList.add("message", "user");

    const image = document.createElement("img");
    image.src = dataUrl;
    image.alt = "Uploaded picture";
    image.style.maxWidth = "220px";
    image.style.width = "100%";
    image.style.borderRadius = "12px";
    image.style.display = "block";

    imageMessage.appendChild(image);
    chatArea.appendChild(imageMessage);

    chatArea.scrollTop = chatArea.scrollHeight;
}

// IMAGE UPLOAD
if (imageButton && imageInput) {

    imageButton.addEventListener("click", function() {
        imageInput.click();
    });

    imageInput.addEventListener("change", function() {

        const file = imageInput.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            alert("Please select a JPG, PNG, or WebP image.");
            imageInput.value = "";
            return;
        }

        if (file.size > 2.5 * 1024 * 1024) {
            alert("Please select an image smaller than 2.5 MB.");
            imageInput.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function(event) {

            const dataUrl = event.target.result;

            selectedImage = {
                mimeType: file.type,
                data: dataUrl.split(",")[1]
            };

            displayImage(dataUrl);
        };

        reader.onerror = function() {
            alert("Could not read the image. Please try again.");
        };

        reader.readAsDataURL(file);
        imageInput.value = "";
    });
}

// SEND MESSAGE AND IMAGE TO GEMINI
chatForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const text = userInput.value.trim();

    if (!text && !selectedImage) return;

    // Display user's text
    if (text) {
        addMessage(text, "user");
    }

    // Clear input
    userInput.value = "";

    // Keep image data for this request
    const imageToSend = selectedImage;

    // Clear selected image after sending
    selectedImage = null;

    const loadingMessage = addMessage(
        "PRATHAM TALKS is thinking...",
        "bot"
    );

    const submitButton = chatForm.querySelector(
        'button[type="submit"], input[type="submit"]'
    );

    if (submitButton) submitButton.disabled = true;
    if (imageButton) imageButton.disabled = true;

    try {

        const response = await fetch("/api/chat", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: text,
                image: imageToSend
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
        if (imageButton) imageButton.disabled = false;

        userInput.focus();
    }
});

// NEW CHAT
newChatButton.addEventListener("click", function() {

    chatArea.innerHTML = "";

    selectedImage = null;

    if (imageInput) {
        imageInput.value = "";
    }

    addMessage(
        "Hello! Welcome to PRATHAM TALKS. How can I help you?",
        "bot"
    );

    userInput.value = "";
    userInput.focus();
});

// VOICE TO TEXT
const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (micButton && SpeechRecognition) {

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

        const transcript =
            event.results[0][0].transcript;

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

} else if (micButton) {

    micButton.addEventListener("click", function() {

        alert(
            "Voice typing is not supported in this browser. Try Google Chrome."
        );
    });
}
