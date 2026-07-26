export default function SpeakButton({ text }) {
  function speak() {
    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";
    speech.rate = 1.2;
    speech.pitch = 8;

    window.speechSynthesis.speak(speech);
  }

  return (
    <button
      onClick={speak}
      className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl mt-6"
    >
      🔊 Hear the Letter
    </button>
  );
}