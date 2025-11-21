import { useState } from "react";
import { addWeight } from "../api/weights.api";
import { useNavigate } from "react-router-dom";

export default function Weight() {
  const [poids, setPoids] = useState("");
  const [measuredAt, setMeasuredAt] = useState("");
  const nav = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
   await addWeight({
  poids: Number(poids),
  measuredAt: measuredAt || new Date().toISOString().slice(0,10),
});

    nav("/");
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: 16, display: "grid", gap: 8 }}>
      <h2>Ajouter une pesée</h2>

      <input
        placeholder="Poids (kg)"
        value={poids}
        onChange={(e) => setPoids(e.target.value)}
      />

      <input
        type="date"
        value={measuredAt}
        onChange={(e) => setMeasuredAt(e.target.value)}
      />

      <button>Ajouter</button>
    </form>
  );
}
