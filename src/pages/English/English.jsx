import { useState } from "react";
import { Link } from "react-router-dom";
import SpeakButton from "../../components/english/SpeakButton";
import alphabet from "../../data/alphabet";
import LetterCard from "../../components/english/LetterCard";

export default function English() {
  // Keeps track of which letter is being shown
  const [currentIndex, setCurrentIndex] = useState(0);

  function nextLetter() {
    if (currentIndex < alphabet.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  }

  function previousLetter() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }

  const currentLetter = alphabet[currentIndex];

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-4xl mx-auto">

        {/* Back Button */}
        <Link
          to="/"
          className="text-sky-600 font-semibold hover:underline"
        >
          ← Back to Home
        </Link>

        {/* Page Title */}
        <h1 className="text-4xl font-bold my-8">
          📖 English Learning
        </h1>

        {/* Letter Card */}
        <LetterCard
          letter={currentLetter.letter}
          emoji={currentLetter.emoji}
          word={currentLetter.word}
        />
        <div className="flex justify-center">
  <SpeakButton
    text={`${currentLetter.letter} for ${currentLetter.word}`}
  />
</div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">

          <button
            onClick={previousLetter}
            disabled={currentIndex === 0}
            className="bg-gray-400 text-white px-6 py-3 rounded-xl disabled:opacity-50"
          >
            ← Previous
          </button>

          <button
            onClick={nextLetter}
            disabled={currentIndex === alphabet.length - 1}
            className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-xl disabled:opacity-50"
          >
            Next →
          </button>

        </div>

      </div>
    </main>
  );
}