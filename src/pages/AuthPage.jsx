import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      const ok = login(username, password);
      if (ok) navigate("/menu");
      else setError("Invalid username or password");
    } else {
      const ok = register(username, password);
      if (ok) navigate("/menu");
      else setError("Username already taken");
    }
  };

  return (
    <Layout>
      <div className="max-w-sm mx-auto mt-10 p-6 bg-white rounded shadow text-center">
        <h2 className="text-2xl font-bold text-green-700 mb-4">
          {isLogin ? "🔐 Login" : "🆕 Create Account"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <input
            type="text"
            placeholder="Username"
            className="w-full border border-green-300 p-2 rounded"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border border-green-300 p-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        {error && <p className="text-red-500 mt-3 text-sm">{error}</p>}

        <button
          onClick={() => {
            setIsLogin(!isLogin);
            setError("");
          }}
          className="mt-4 text-sm text-green-600 underline"
        >
          {isLogin
            ? "Don’t have an account? Create one"
            : "Already have an account? Log in"}
        </button>
      </div>
    </Layout>
  );
}
