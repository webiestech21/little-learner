export default function LetterCard({
  letter,
  emoji,
  word,
}) {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-10 text-center">

      <h2 className="text-2xl font-semibold text-slate-600">
        Today's Letter
      </h2>

      <h1 className="text-9xl font-bold mt-6 text-sky-600">
        {letter}
      </h1>

      <div className="text-8xl mt-6">
        {emoji}
      </div>

      <h2 className="text-5xl font-bold mt-4">
        {word}
      </h2>

    </div>
  );
}