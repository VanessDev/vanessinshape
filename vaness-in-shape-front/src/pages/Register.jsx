import { useState } from "react";
import { register } from "../api/auth.api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const nav = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    await register(form);
    nav("/login");
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: 16, display: "grid", gap: 8 }}>
      <h2>Inscription</h2>

      <input
        placeholder="Nom"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        placeholder="Mot de passe"
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button>S'inscrire</button>
    </form>
  );
}
