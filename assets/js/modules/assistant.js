export function initAssistant() {
  const form = document.querySelector("#chat-form");
  const input = document.querySelector("#chat-input");
  const messages = document.querySelector("#chat-messages");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const bubble = document.createElement("div");
    bubble.className = "chat-bubble user-bubble";
    bubble.textContent = text;
    messages.append(bubble);
    input.value = "";
    const reply = document.createElement("div");
    reply.className = "chat-bubble assistant-bubble";
    reply.textContent = "I’ve received your message. AI connection is not configured yet; this chat is currently a UI preview.";
    messages.append(reply);
    messages.scrollTop = messages.scrollHeight;
  });
  document.querySelector("#open-assistant")?.addEventListener("click", () => document.querySelector('[data-open="assistant"]')?.click());
}