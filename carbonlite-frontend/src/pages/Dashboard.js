
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";
import Navbar from "../components/Navbar";
import BadgesPanel from "../components/BadgesPanel";

function Dashboard() {
  const [log, setLog] = useState(null);
  const [logs, setLogs] = useState([]);
  const username = localStorage.getItem("username") || "there";

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

    API.get(`/carbon/${userId}`).then(res => {
      if (res.data && res.data.length > 0) {
        setLog(res.data[0]);           // latest entry = today
        setLogs(res.data.slice(0, 7)); // last 7 entries = weekly view
      }
    });
  }, []);

  const target = 100;
  let progress = 0;
  let status = "idle";

  if (log) {
    if (log.totalEmission <= target) {
      progress = 100;
      status = "success";
    } else {
      progress = Math.round((target / log.totalEmission) * 100);
      status = "exceeded";
    }
  }

  return (
    <>
      <Navbar />

      <div className="p-8">
        {/* HEADER */}
        <h1 className="text-3xl font-bold mb-1">
          Hi {username} 👋
        </h1>
        <p className="text-green-600 mb-6">
          Carbon tracking active ♻️
        </p>

        {/* TODAY SUMMARY */}
        <div className="bg-green-100 p-4 rounded mb-6 font-medium">
          Today’s Total Emission:
          <span className="ml-2 text-lg font-semibold">
            {log ? log.totalEmission : "--"} kg CO₂
          </span>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* LIFESTYLE SURVEY */}
          <div className="border p-4 rounded">
            <h2 className="font-semibold mb-1">Lifestyle Survey</h2>
            <p className="text-sm text-gray-600 mb-2">
              Submit daily lifestyle data
            </p>
            <Link to="/survey" className="text-blue-600 text-sm font-medium">
              Fill Survey →
            </Link>
          </div>

          {/* CARBON LOGS (WEEK VIEW) */}
          <div className="border p-4 rounded">
            <h2 className="font-semibold mb-3">Carbon Logs (Last 7 days)</h2>

            <ul className="space-y-2 text-sm">
              {logs.map((l, i) => (
                <li
                  key={i}
                  className="flex justify-between bg-gray-50 px-3 py-2 rounded"
                >
                  <span>Day {i + 1}</span>
                  <span className="font-medium">
                    {l.totalEmission} kg CO₂
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* GOALS */}
          <div className="border p-4 rounded">
            <h2 className="font-semibold mb-3">Daily Goal</h2>

            {log ? (
              <div className="flex items-center gap-6">
                <svg width="80" height="80">
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    stroke={status === "exceeded" ? "#ef4444" : "#22c55e"}
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray="226"
                    strokeDashoffset={226 - (progress / 100) * 226}
                    strokeLinecap="round"
                    transform="rotate(-90 40 40)"
                  />
                  <text
                    x="50%"
                    y="50%"
                    dominantBaseline="middle"
                    textAnchor="middle"
                    className="text-sm font-semibold"
                  >
                    {progress}%
                  </text>
                </svg>

                <div className="text-sm">
                  <p>
                    Target: <strong>100 kg/day</strong>
                  </p>
                  <p>
                    Current: <strong>{log.totalEmission} kg</strong>
                  </p>
                  <p
                    className={`mt-1 font-medium ${
                      status === "exceeded"
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    {status === "exceeded"
                      ? "Goal exceeded"
                      : "Goal achieved"}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                Submit a survey to activate goals
              </p>
            )}
          </div>

          {/* BADGES */}
          <div className="border p-4 rounded">
            <h2 className="font-semibold mb-3">Badges</h2>
            <BadgesPanel />
          </div>

       
          <div className="border p-4 rounded md:col-span-2">
            <h2 className="font-semibold mb-3">
              Eco Actions :-
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="bg-green-50 p-3 rounded text-center">
                🌳 Tree Planting
              </div>
              <div className="bg-green-50 p-3 rounded text-center">
                🚲 Green Transport
              </div>
              <div className="bg-green-50 p-3 rounded text-center">
                🔋 Renewable Energy
              </div>
              <div className="bg-green-50 p-3 rounded text-center">
                ♻️ Waste Reduction
              </div>
            </div>

            <p className="text-xs text-gray-500 mt-3">
              Marketplace integration planned in future versions
            </p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Dashboard;
