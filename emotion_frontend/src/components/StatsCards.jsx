import { useEffect, useState } from "react";
import { getStats } from "../services/emotionService";


function StatsCards() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const data = await getStats();
    setStats(data);
  };

  if (!stats) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/10">
        <h3 className="text-gray-300">Total Predictions</h3>
        <p className="text-4xl font-bold text-white mt-2">
          {stats.totalPredictions}
        </p>
      </div>

      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/10">
        <h3 className="text-gray-300">Average Confidence</h3>
        <p className="text-4xl font-bold text-white mt-2">
          {stats.averageConfidence}%
        </p>
      </div>

      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/10">
        <h3 className="text-gray-300">Top Emotion</h3>
        <p className="text-4xl font-bold text-white mt-2 capitalize">
          {stats.mostCommonEmotion}
        </p>
      </div>
    </div>
  );
}

export default StatsCards;
