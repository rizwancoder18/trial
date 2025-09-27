// src/pages/Classes.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";
import { getToken } from "./utils/auth";

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!getToken()) navigate("/login");
  }, [navigate]);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        setLoading(true);
        const res = await fetch("http://localhost:5000/api/classes", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          const js = await res.json();
          return alert(js.message || "Error fetching classes");
        }
        const data = await res.json();
        setClasses(data);
      } catch (err) {
        console.error(err);
        setClasses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchClasses();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="mt-6">
      <h2 className="text-2xl font-semibold mb-4" style={{ color: "#fa7537" }}>
        Classes
      </h2>

      {loading ? (
        <p>Loading…</p>
      ) : classes.length === 0 ? (
        <p className="text-gray-600">No classes assigned yet.</p>
      ) : (
        <div className="flex flex-wrap gap-3">
          {classes.map((g) => (
            <Link
              key={g}
              to={`/classes/${g}`}
              className="px-4 py-2 bg-white border rounded shadow-sm hover:shadow-md"
              style={{ borderColor: "#fa7537" }}
            >
              Class {g}
            </Link>
          ))}
        </div>
      )}

      <p className="mt-4 text-sm text-gray-600">Click a class to view its students / attendance.</p>
    </div>
  );
}
