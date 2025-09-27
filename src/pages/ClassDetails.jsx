import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function ClassDetail() {
  const { grade } = useParams();
  const { token } = useAuth();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGrade = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:5000/api/students?grade=${grade}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          const js = await res.json();
          alert(js.message || "Error");
          setStudents([]);
          return;
        }
        const data = await res.json();
        setStudents(data);
      } catch (err) {
        console.error(err);
        setStudents([]);
      } finally {
        setLoading(false);
      }
    };
    fetchGrade();
  }, [grade, token]);

  return (
    <div className="mt-6">
      <h2 className="text-2xl font-bold mb-3" style={{ color: "#fa7537" }}>Class {grade} students</h2>
      {loading ? (
        <p>Loading…</p>
      ) : students.length === 0 ? (
        <p>No students in Class {grade} yet.</p>
      ) : (
        <div className="overflow-auto bg-white p-4 rounded shadow-sm">
          <table className="min-w-full border text-sm">
            <thead style={{ backgroundColor: "#fa7537", color: "white" }}>
              <tr>
                <th className="p-2 border">#</th>
                <th className="p-2 border">Full Name</th>
                <th className="p-2 border">DOB</th>
                <th className="p-2 border">Phone</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => (
                <tr key={i} className="text-center hover:bg-orange-50">
                  <td className="p-2 border">{i + 1}</td>
                  <td className="p-2 border">{s.fullName}</td>
                  <td className="p-2 border">{s.dob}</td>
                  <td className="p-2 border">{s.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
