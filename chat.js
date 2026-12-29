
import { model } from "./firebase.js";
import { detectMood } from "./mood.js";
import { remember, getMemories } from "./memory.js";
import { speakUzbek } from "./voice.js";

export function setupChat() {
  const input = document.getElementById("message");
  const reply = document.getElementById("reply");
  const button = document.querySelector(".chat button");

  if (!input || !reply || !button) {
    console.error("JOZI chat elements not found");
    return;
  }

  const chat = model.startChat({
    history: []
  });

  async function sendMessage() {
    const message = input.value.trim();
    if (!message) return;

    input.value = "";
    reply.textContent = "JOZI o'ylayapti...";

    button.disabled = true;

    try {
      const mood = detectMood(message);

      if (/eslab qol/i.test(message)) {
        const note = message.replace(/eslab qol[:\s-]*/i, "").trim();

        if (note) {
          await remember(note);
        }
      }

      const memories = await getMemories();

      const memoryContext = memories
        .map(item => item.text)
        .filter(Boolean)
        .slice(0, 10)
        .join("\n");

      const prompt = `
You are JOZI, a friendly, smart and playful female AI.
You speak naturally in Uzbek.

User mood: ${mood}

Saved memories:
${memoryContext || "No saved memories yet."}

User message:
${message}

Answer naturally and clearly in Uzbek.
Avoid repeating previous answers.
`;

      const result = await chat.sendMessage(prompt);
      const answer = result.response.text();

      reply.textContent = answer;
      speakUzbek(answer);

    } catch (error) {
      console.error("JOZI Chat Error:", error);

      reply.textContent =
        "Kechirasan, Gemini bilan bog'lanishda xatolik yuz berdi.";
    } finally {
      button.disabled = false;
    }
  }

  button.addEventListener("click", sendMessage);

  input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      sendMessage();
    }
  });
}

