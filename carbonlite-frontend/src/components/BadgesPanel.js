import { useEffect, useState } from "react";
import API from "../api/api";

function BadgesPanel() {
  const [badges, setBadges] = useState([]);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

    API.get(`/badges/${userId}`)
      .then(res => setBadges(res.data))
      .catch(() => {});
  }, []);

  return (
    <div className="border p-4 rounded">
      <h2 className="font-semibold mb-3">Badges</h2>

      {badges.length === 0 ? (
        <p className="text-gray-500 text-sm">No badges earned yet</p>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {badges.map(badge => (
            <div
              key={badge.id}
              className="flex items-center gap-2 bg-green-50 p-2 rounded"
            >
              <span className="text-xl">🏅</span>
              <div>
                <p className="text-sm font-medium">{badge.badgeName}</p>
                <p className="text-xs text-gray-500">
                  {badge.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BadgesPanel;
