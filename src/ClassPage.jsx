import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getToken } from "./utils/auth";

export default function ClassPage() {
  const { grade } = useParams();
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const token = getToken();

  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        // Fetch students
        const studentsRes = await fetch(`http://localhost:5000/api/students?grade=${grade}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const studentsData = await studentsRes.json();

        // Fetch attendance for today
        const attendanceRes = await fetch(`http://localhost:5000/api/attendance?grade=${grade}&date=${today}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const attendanceData = await attendanceRes.json();

        setStudents(studentsData);
        setAttendance(attendanceData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [grade, token, today]);

  function toggleAttendance(studentId) {
    setAttendance((prev) => {
      const current = prev[studentId];
      const next = current === "present" ? "absent" : "present";
      return { ...prev, [studentId]: next };
    });
  }

  async function saveAttendance() {
    setSaving(true);
    try {
      const res = await fetch("http://localhost:5000/api/attendance", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          grade,
          date: today,
          attendance,
        }),
      });
      if (!res.ok) {
        const js = await res.json();
        alert(js.message || "Error saving attendance");
      } else {
        alert("Attendance saved successfully");
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p>Loading students and attendance…</p>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4" style={{ color: "#fa7537" }}>
        Class {grade} - Attendance for {today}
      </h2>

      {students.length === 0 ? (
        <p>No students found for this class.</p>
      ) : (
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="border p-2 text-left">Student Name</th>
              <th className="border p-2">Attendance</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, idx) => (
              <tr key={idx}>
                <td className="border p-2">{s.fullName}</td>
                <td className="border p-2 text-center">
                  <button
                    onClick={() => toggleAttendance(s.id || s.fullName)}
                    style={{
                      backgroundColor:
                        attendance[s.id || s.fullName] === "present"
                          ? "#4ade80"
                          : "#f87171",
                      color: "white",
                      padding: "4px 10px",
                      borderRadius: "4px",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    {attendance[s.id || s.fullName] === "present"
                      ? "Present"
                      : "Absent"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button
        onClick={saveAttendance}
        disabled={saving}
        className="mt-4 px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
      >
        {saving ? "Saving…" : "Save Attendance"}
      </button>
    </div>
  );
}
