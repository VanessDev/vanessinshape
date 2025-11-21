import { useEffect, useState } from "react";
import {
  getMyWeights,
  getMyStats,
  deleteWeight,
} from "../api/weights.api";
import Weightchart from "../components/Weightchart";

export default function Board() {
  const [weights, setWeights] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const w = await getMyWeights();
      setWeights(w.data);

      const s = await getMyStats();
      setStats(s.data);
    } catch (e) {
      console.error(e);
      setStats(null);
      setWeights([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id) {
    try {
      await deleteWeight(id);
      load();
    } catch (e) {
      console.error(e);
      alert("Erreur suppression pesée");
    }
  }

  const chartData = weights.map((w) => ({
    ...w,
    measuredAt: w.measuredAt?.slice(0, 10),
  }));

  return (
    <div className="page">
      <h1>Vaness in Shape</h1>

      <div className="card">
        {loading && <p>Chargement...</p>}

        {!loading && stats?.hasData ? (
          <>
            <div className="stats-grid">
              <div className="stat-tile">
                <div className="label">Date de départ</div>
                <div className="value">
                  {stats.dateDebut?.slice(0, 10)}
                </div>
              </div>

              <div className="stat-tile">
                <div className="label">Nombre de mesures</div>
                <div className="value">{stats.nbMesures}</div>
              </div>

              <div className="stat-tile">
                <div className="label">Poids initial</div>
                <div className="value">{stats.poidsInitial} kg</div>
              </div>

              <div className="stat-tile">
                <div className="label">Poids actuel</div>
                <div className="value">{stats.poidsActuel} kg</div>
              </div>

              <div className="stat-tile">
                <div className="label">Variation totale</div>
                <div className="value">
                  {stats.variationTotale} kg
                </div>
              </div>

              <div className="stat-tile">
                <div className="label">IMC</div>
                <div className="value">
                  {stats.imc ?? "—"}{" "}
                  {stats.categorieImc ? `(${stats.categorieImc})` : ""}
                </div>
              </div>

              <div className="stat-tile">
                <div className="label">Variation 30 jours</div>
                <div className="value">
                  {stats.variation30Jours ?? "—"} kg
                </div>
              </div>

              <div className="stat-tile">
                <div className="label">Objectif</div>
                <div className="value">
                  {stats.poidsObjectif
                    ? `${stats.poidsObjectif} kg`
                    : "Non défini"}
                </div>
              </div>

              <div className="stat-tile">
                <div className="label">Estimation objectif</div>
                <div className="value">
                  {stats.estimationJoursObjectif !== null &&
                  stats.estimationJoursObjectif !== undefined
                    ? `${stats.estimationJoursObjectif} jours`
                    : "—"}
                </div>
              </div>
            </div>

            <h2>Courbe de poids</h2>
            <div className="chart-card">
              <Weightchart data={chartData} />
            </div>
          </>
        ) : null}

        {!loading && (!stats || !stats.hasData) && (
          <p>Aucune pesée encore. Va dans “Pesée” pour en ajouter 💗</p>
        )}
      </div>

      <h2 style={{ marginTop: 18 }}>Historique</h2>

      {weights.length === 0 && (
        <p>Pas encore de pesées enregistrées.</p>
      )}

      <ul>
        {weights.map((w) => (
          <li className="history-item" key={w.id}>
            <span>
              {w.measuredAt?.slice(0, 10)} — {w.poids} kg
            </span>
            <button
              className="secondary"
              onClick={() => handleDelete(w.id)}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
