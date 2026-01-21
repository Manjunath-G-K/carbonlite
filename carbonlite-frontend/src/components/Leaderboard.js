import { useEffect, useState } from "react";
import API from "../api/api";

function Leaderboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get("/leaderboard").then(res => setUsers(res.data));
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-xl font-semibold mb-4">Leaderboard</h2>
      <ul>
        {users.map((u, i) => (
          <li key={i}>
            {u.name} — {u.badgeCount} badges
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Leaderboard;
