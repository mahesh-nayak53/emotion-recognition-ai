import { useEffect, useState } from "react";
import { getHistory } from "../services/emotionService";

function HistoryTable() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const data = await getHistory();
      setHistory(data.reverse());
    } catch (error) {
      console.error(error);
    }
  };

  const getEmotionColor = (emotion) => {
    switch (emotion?.toLowerCase()) {
      case "happy":
        return "bg-green-500/20 text-green-300 border-green-500/30";
      case "sad":
        return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      case "angry":
        return "bg-red-500/20 text-red-300 border-red-500/30";
      case "fear":
        return "bg-purple-500/20 text-purple-300 border-purple-500/30";
      case "neutral":
        return "bg-gray-500/20 text-gray-300 border-gray-500/30";
      case "surprise":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      case "disgust":
        return "bg-orange-500/20 text-orange-300 border-orange-500/30";
      default:
        return "bg-cyan-500/20 text-cyan-300 border-cyan-500/30";
    }
  };

  return (
    <div className="overflow-hidden rounded-3xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-white text-3xl font-bold">Prediction History</h2>

        <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-gray-300">
          Total Records: {history.length}
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full text-left">
          <thead className="bg-white/5">
            <tr>
              <th className="p-4 text-gray-300 font-semibold">Sl No</th>
              <th className="p-4 text-gray-300 font-semibold">Emotion</th>
              <th className="p-4 text-gray-300 font-semibold">Confidence</th>
              <th className="p-4 text-gray-300 font-semibold">Uploaded Image</th>
              <th className="p-4 text-gray-300 font-semibold">Date & Time</th>
            </tr>
          </thead>

          <tbody>
            {history.map((item, index) => (
              <tr
                key={item.id}
                className="border-t border-white/10 hover:bg-white/5 transition-all duration-300"
              >
                <td className="p-4 text-gray-200 font-medium">
                  {index + 1}
                </td>

                <td className="p-4">
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold border ${getEmotionColor(
                      item.emotion,
                    )}`}
                  >
                    {item.emotion.toUpperCase()}
                  </span>
                </td>

                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-32 bg-gray-700 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 h-3 rounded-full"
                        style={{ width: `${item.confidence}%` }}
                      />
                    </div>

                    <span className="text-white font-medium">
                      {item.confidence}%
                    </span>
                  </div>
                </td>

                <td className="p-4 text-gray-300">{item.imageName}</td>

                <td className="p-4 text-gray-400 text-sm">
                  {item.createdAt
                    ? new Date(item.createdAt).toLocaleString()
                    : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default HistoryTable;
