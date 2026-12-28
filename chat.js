import { model } from "./firebase.js";

export function setupChat() {
  const input = document.getElementById("message");
  const reply = document.getElementById("reply");
  const button = document.querySelector(".chat button");

  const chat = model.startChat({
    history: [],
    systemInstruction: {
      parts: [{
        text: `Sen JOZI ismli aqlli, samimiy va hazilkash AI yordamchisan.
        Faqat o'zbek tilida javob ber.
        Foydalanuvchini Rahmonali Cyber Daho deb chaqir.
        Javoblaring tabiiy va tushunarli bo'lsin.`
      }]
    }
  });

  async function sendMessage() {
    const message = input.value.trim();
    if (!message) return;

    reply.textContent = "JOZI javob tayyorlamoqda...";
    input.value = "";

    try {
      const result = await chat.sendMessage(message);
      reply.textContent = result.response.text();
    } catch (error) {
      console.error(error);
      reply.textContent = "JOZI hozir Gemini bilan bog'lana olmadi.";
    }
  }

  button.addEventListener("click", sendMessage);

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") sendMessage();
  });
}