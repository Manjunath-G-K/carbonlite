import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

function Survey() {
  const [transportMode, setTransportMode] = useState("");
  const [dietType, setDietType] = useState("");
  const [energyUsage, setEnergyUsage] = useState("");
  const navigate = useNavigate();

  const submitSurvey = async () => {
    const userId = localStorage.getItem("userId");

    try {
      await API.post(`/survey/${userId}`, {
        transportMode,
        dietType,
        energyUsage: Number(energyUsage),
      });

      navigate("/dashboard");
    } catch (e) {
      alert("Survey failed");
    }
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Lifestyle Survey</h2>

      <input
        className="border p-2 w-full mb-3"
        placeholder="Transport Mode (car / bike / bus)"
        value={transportMode}
        onChange={(e) => setTransportMode(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-3"
        placeholder="Diet Type (veg / non-veg)"
        value={dietType}
        onChange={(e) => setDietType(e.target.value)}
      />

      <input
        type="number"
        className="border p-2 w-full mb-4"
        placeholder="Daily Energy Usage"
        value={energyUsage}
        onChange={(e) => setEnergyUsage(e.target.value)}
      />

      <button
        onClick={submitSurvey}
        className="bg-blue-600 text-white px-4 py-2 w-full"
      >
        Submit Survey
      </button>

      <button
        onClick={() => navigate("/dashboard")}
        className="mt-3 text-blue-600 underline w-full"
      >
        Back to Dashboard
      </button>
    </div>
  );
}

export default Survey;
