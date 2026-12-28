
import { model } from "./firebase.js";
import { detectMood } from "./mood.js";
import { remember, getMemories } from "./memory.js";

export function setupChat() {
  const input = document.getElementById("message");
  const reply = document.getElementById("reply");
  const button = document.querySelector(".chat button");

  const chat = model.startChat({
    history: []
  });

  async function sendMessage() {
    const message = input.value.trim();
    if (!message) return;

    input.value = "";
    reply.textContent = "JOZI is thinking...";

    try {
      const mood = detectMood(message);

      let memoryNotice = "";

      // Save information only when the user explicitly asks.
      if (/eslab qol/i.test(message)) {
        const note = message.replace(/eslab qol[:\s-]*/i, "").trim();

        if (note) {
          memoryNotice = await remember(note);
        }
      }

      // Load previously saved memories.
      const memories = await getMemories();
      const memoryContext = memories
        .map(item => item.text)
        .filter(Boolean)
        .slice(0, 10)
        .join("\n");

      const prompt = `
User mood: ${mood}

Saved memories:
${memoryContext || "No saved memories yet."}

User message:
${message}

Respond naturally in Uzbek.
Use relevant saved memories when helpful.
Do not repeat the same answer unnecessarily.
`;

      const result = await chat.sendMessage(prompt);
      const answer = result.response.text();

      reply.textContent = answer;

      if (memoryNotice) {
        console.log(memoryNotice);
      }

    } catch (error) {
      console.error("JOZI Chat Error:", error);
      reply.textContent =
        "JOZI Gemini bilan bog'lana olmadi. Firebase sozlamalarini tekshirish kerak.";
    }
  }

  button.addEventListener("click", sendMessage);

  input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      sendMessage();
    }
  });
}
