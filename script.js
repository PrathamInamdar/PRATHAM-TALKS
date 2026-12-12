const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const chatArea = document.getElementById("chatArea");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  document.getElementById("welcome")?.remove();

  addMessage(message, "user");
  input.value = "";
  input.disabled = true;

  const typing = document.createElement("div");
  typing.className = "message";
  typing.textContent = "PRATHAM TALKS is typing...";
  chatArea.appendChild(typing);

  await new Promise(resolve => setTimeout(resolve, 1000));

  typing.remove();

  addMessage(
    "This is a demo response. Real AI connection is coming soon!",
    "bot"
  );

  input.disabled = false;
  input.focus();
});

function addMessage(text, sender) {
  const element = document.createElement("div");
  element.className = "message " + sender;
  element.textContent = text;
  chatArea.appendChild(element);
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
console.log("PRATHAM TALKS JavaScript loaded!");
