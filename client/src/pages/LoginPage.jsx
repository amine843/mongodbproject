import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api.js";
import { useAuth } from "../AuthContext.jsx";
import GlassLayout from "../layouts/GlassLayout.jsx";
import loginImage from "../assets/167628-bleu_de_cobalt-rectangle-de_teintes_et_de_nuances-pente-art-3840x2160.jpg";   
export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const res = await API.post("/auth/login", { username, password });
      login(res.data);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  }

  return (
    <GlassLayout
      title="Welcome back"
      subtitle="Login to manage your blog posts."
      image={loginImage}  
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wide text-gray-300">
            Username
          </label>
          <input
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          className="w-full mt-2 py-2.5 rounded-xl bg-emerald-500 text-sm font-semibold text-white hover:bg-emerald-600 transition shadow-lg shadow-emerald-500/30"
        >
          Login
        </button>
      </form>

      <p className="mt-6 text-xs text-gray-300">
        Don&apos;t have an account?{" "}
        <Link to="/register" className="text-emerald-400 hover:underline">
          Create one
        </Link>
      </p>
    </GlassLayout>
  );
}
