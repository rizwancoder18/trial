import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, id }),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.message || "Login failed");
      login(data.token, data.user);
      nav("/classes");
    } catch (err) {
      console.error(err);
      alert("Login error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 bg-white rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold mb-4" style={{ color: "#fa7537" }}>
        Sign In
      </h2>
      <form onSubmit={handle} className="space-y-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          required
          className="w-full border rounded px-3 py-2"
        />
        <input
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Your ID (provided by Principal)"
          required
          className="w-full border rounded px-3 py-2"
        />
        <button
          type="submit"
          className="w-full py-2 rounded text-white font-semibold"
          style={{ backgroundColor: "#fa7537" }}
          disabled={loading}
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
      <p className="text-sm text-gray-600 mt-3">
        If you are the Principal use: name <b>Principal</b> and id <b>principal-1</b> (default).
      </p>
    </div>
  );
}
