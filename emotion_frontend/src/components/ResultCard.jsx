function ResultCard({ result }) {
  if (!result) return null;

  const getColor = (emotion) => {
    switch (emotion?.toLowerCase()) {
      case "happy":
        return "bg-green-500";
      case "sad":
        return "bg-blue-500";
      case "angry":
        return "bg-red-500";
      case "fear":
        return "bg-purple-500";
      case "neutral":
        return "bg-gray-500";
      case "disgust":
        return "bg-orange-500";
      case "surprise":
        return "bg-yellow-500";
      default:
        return "bg-cyan-500";
    }
  };

  return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl shadow-2xl p-6 max-w-md w-full min-h-[520px] flex flex-col">
      <h2 className="text-xl font-bold text-white mb-5">Prediction Result</h2>

      <div className="flex justify-center mb-5">
        <span
          className={`${getColor(
            result.emotion,
          )} px-5 py-2 rounded-full text-white font-semibold shadow-lg`}
        >
          {result.emotion.toUpperCase()}
        </span>
      </div>

      <div className="mb-3 flex justify-between">
        <span className="text-gray-300 text-sm">Confidence Score</span>

        <span className="text-white font-bold">{result.confidence}%</span>
      </div>

      <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
        <div
          className="bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 h-4 rounded-full transition-all duration-1000"
          style={{ width: `${result.confidence}%` }}
        />
      </div>

      <div className="grid grid-cols-2 gap-3 mt-6">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-3">
          <p className="text-gray-400 text-xs">Emotion</p>

          <p className="text-white font-semibold mt-1">{result.emotion}</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-3">
          <p className="text-gray-400 text-xs">Confidence</p>

          <p className="text-white font-semibold mt-1">{result.confidence}%</p>
        </div>
      </div>

      <div className="flex-1"></div>

      <div className="mt-6 border border-white/10 rounded-2xl p-4 bg-white/5">
        <p className="text-gray-400 text-xs mb-2">AI Analysis</p>

        <p className="text-white text-sm">
          The model predicts a strong indication of{" "}
          <span className="font-semibold">{result.emotion}</span> with a
          confidence score of{" "}
          <span className="font-semibold">{result.confidence}%</span>.
        </p>
      </div>
    </div>
  );
}

export default ResultCard;
