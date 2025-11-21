import { useEffect, useState } from "react";
import { getMe, updateMe } from "../api/auth.user";

export default function Prolife() {
  const [form, setForm] = useState({
    age: "",
    taille: "",
    sexe: "femme",
    poidsObjectif: "",
  });

  useEffect(() => {
    getMe().then((res) => {
      const u = res.data;
      setForm({
        age: u.age ?? "",
        taille: u.taille ?? "",
        sexe: u.sexe ?? "femme",
        poidsObjectif: u.poidsObjectif ?? "",
      });
    });
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await updateMe({
      age: form.age ? Number(form.age) : null,
      taille: form.taille ? Number(form.taille) : null,
      sexe: form.sexe,
      poidsObjectif: form.poidsObjectif ? Number(form.poidsObjectif) : null,
    });
    alert("Profil mis à jour !");
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: 16, display: "grid", gap: 8 }}>
      <h2>Mon profil</h2>

      <input
        placeholder="Age"
        value={form.age}
        onChange={(e) => setForm({ ...form, age: e.target.value })}
      />

      <input
        placeholder="Taille (cm)"
        value={form.taille}
        onChange={(e) => setForm({ ...form, taille: e.target.value })}
      />

      <select
        value={form.sexe}
        onChange={(e) => setForm({ ...form, sexe: e.target.value })}
      >
        <option value="femme">Femme</option>
        <option value="homme">Homme</option>
      </select>

      <input
        placeholder="Poids objectif (kg)"
        value={form.poidsObjectif}
        onChange={(e) =>
          setForm({ ...form, poidsObjectif: e.target.value })
        }
      />

      <button>Enregistrer</button>
    </form>
  );
}
