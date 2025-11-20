import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import GlassLayout from "../layouts/GlassLayout.jsx";
import API from "../api.js";
import registerImage from "../assets/167628-bleu_de_cobalt-rectangle-de_teintes_et_de_nuances-pente-art-3840x2160.jpg";  // 👈

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      await API.post("/auth/register", { username, password });
      alert("Compte créé avec succès, vous pouvez vous connecter maintenant.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'inscription");
    }
  }

  return (
    <GlassLayout
      title="Create new account"
      subtitle="Let’s get you started."
      image={registerImage}   // 👈

    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wide text-gray-300">
            Username
          </label>
          <input
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
            placeholder="Enter a username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wide text-gray-300">
            Password
          </label>
          <input
            type="password"
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
            placeholder="Enter a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          className="w-full mt-2 py-2.5 rounded-xl bg-emerald-500 text-sm font-semibold text-white hover:bg-emerald-600 transition shadow-lg shadow-emerald-500/30"
        >
          Sign up
        </button>
      </form>

      <p className="mt-6 text-xs text-gray-300">
        Already a user?{" "}
        <Link to="/login" className="text-emerald-400 hover:underline">
          Login
        </Link>
      </p>
    </GlassLayout>
  );
}
