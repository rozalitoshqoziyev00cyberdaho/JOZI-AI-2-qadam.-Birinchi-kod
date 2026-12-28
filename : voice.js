
export function setupVoice(onMessage) {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    console.warn("Ovoz tanish brauzerda mavjud emas.");
    return null;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "uz-UZ";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript;
    onMessage(text);
  };

  recognition.onerror = (event) => {
    console.error("Mikrofon xatosi:", event.error);
  };

  return {
    start() {
      recognition.start();
    },
    stop() {
      recognition.stop();
    }
  };
}

export function speakUzbek(text) {
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "uz-UZ";
  speech.rate = 0.95;
  speech.pitch = 1.05;

  window.speechSynthesis.speak(speech);
}
