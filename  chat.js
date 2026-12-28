
export function setupChat() {
  const input = document.getElementById("message");
  const reply = document.getElementById("reply");
  const button = document.querySelector(".chat button");

  const history = [];

  async function sendMessage() {
    const message = input.value.trim();

    if (!message) return;

    history.push({
      role: "user",
      text: message
    });

    reply.textContent = "JOZI javob tayyorlamoqda...";
    input.value = "";

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message,
          history
        })
      });

      if (!response.ok) {
        throw new Error("AI server bilan aloqa yo'q");
      }

      const data = await response.json();

      reply.textContent = data.reply;

      history.push({
        role: "assistant",
        text: data.reply
      });

    } catch (error) {
      reply.textContent =
        "JOZI hozir AI serverga ulanmagan. Keyinroq urinib ko'r.";
      console.error(error);
    }
  }

  button.addEventListener("click", sendMessage);

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") sendMessage();
  });
}
