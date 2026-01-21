import { useEffect, useState } from "react";
import API from "../api/api";

function CarbonChart() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

    API.get(`/carbon/${userId}`)
      .then(res => setLogs(res.data))
      .catch(() => {});
  }, []);

  if (logs.length === 0) {
    return <p className="text-sm text-gray-500">No carbon data yet</p>;
  }

  return (
    <div className="space-y-2">
      {logs.map(log => (
        <div
          key={log.id}
          className="flex justify-between bg-gray-100 p-2 rounded"
        >
          <span>{log.date}</span>
          <span className="font-semibold">
            {log.totalEmission} kg CO₂
          </span>
        </div>
      ))}
    </div>
  );
}

export default CarbonChart;
