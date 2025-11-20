import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AuthProvider, useAuth } from "./AuthContext.jsx";
import ProtectedRoute from "../src/ProtectRoute.jsx";

import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import PostFormPage from "./pages/PostFormPage.jsx";
import "./App.css";
function TopBar() {
  const { user, logout } = useAuth();

  return (
    <div className="fixed top-4 right-6 z-30">
      <div className="bg-black/40 border border-white/10 backdrop-blur-xl rounded-full px-4 py-2 flex items-center gap-3 shadow-lg">
        <Link to="/" className="text-xs text-gray-200 hover:text-white">
          Home
        </Link>
        {user ? (
          <>
            <span className="text-xs text-gray-300">Hi, {user.username}</span>
            <button
              onClick={logout}
              className="text-xs px-3 py-1 rounded-full bg-red-500 text-white hover:bg-red-600 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="text-xs px-3 py-1 rounded-full bg-emerald-500 text-white hover:bg-emerald-600 transition"
            >
              Login
            </Link>
            <Link to="/register" className="text-emerald-400 hover:underline">
  Create one
</Link>
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <TopBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/new"
            element={
              <ProtectedRoute>
                <PostFormPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit/:id"
            element={
              <ProtectedRoute>
                <PostFormPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
