const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const chatArea = document.getElementById("chatArea");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const message = input.value.trim();

  if (!message) return;

  document.getElementById("welcome")?.remove();

  addMessage(message, "user");

  input.value = "";
});

function addMessage(text, sender) {
  const messageElement = document.createElement("div");

  messageElement.className = "message " + sender;
  messageElement.textContent = text;

  chatArea.appendChild(messageElement);
  chatArea.scrollTop = chatArea.scrollHeight;
}

function newChat() {
  chatArea.innerHTML = `
    <div class="welcome" id="welcome">
      <h1>Welcome to PRATHAM TALKS</h1>
      <p>Your AI conversation space.</p>
    </div>
  `;
}
