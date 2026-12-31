export function detectMood(message) {
  const text = message.toLowerCase();

  const moods = {
    happy: ["happy", "great", "wonderful", "xursand", "zo'r", "ajoyib"],
    sad: ["sad", "unhappy", "xafa", "g'amgin"],
    angry: ["angry", "mad", "jahlim", "g'azab"],
    calm: ["calm", "peaceful", "tinch", "xotirjam"]
  };

  for (const [mood, words] of Object.entries(moods)) {
    if (words.some(word => text.includes(word))) {
      return mood;
    }
  }

  return "neutral";
}