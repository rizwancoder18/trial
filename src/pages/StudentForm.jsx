// src/pages/StudentForm.jsx
import React, { useEffect, useState } from "react";
import { getToken } from "../utils/auth";

const API_URL = "http://localhost:5000/api/students";
const gradeOptions = Array.from({ length: 9 }, (_, i) => (i + 1).toString());

export default function StudentForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    gender: "",
    email: "",
    phone: "",
    address: "",
    grade: "",
    parentName: "",
    parentPhone: "",
  });

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterGrade, setFilterGrade] = useState("all");

  useEffect(() => {
    fetchStudents(filterGrade);
    // eslint-disable-next-line
  }, [filterGrade]);

  const fetchStudents = async (grade) => {
    try {
      setLoading(true);
      const url =
        grade && grade !== "all" ? `${API_URL}?grade=${grade}` : API_URL;

      const res = await fetch(url, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
      });

      if (!res.ok) {
        throw new Error(`HTTP error: ${res.status}`);
      }
      const data = await res.json();
      console.log("Fetched students:", data);
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching students:", err);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    console.log("Deleting student with ID:", id);
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(`Failed to delete student: ${res.status} ${errJson.message || ""}`);
      }

      // Success — refresh list
      fetchStudents(filterGrade);
    } catch (err) {
      console.error("Error deleting student:", err);
      alert("Failed to delete student. " + err.message);
    }
  };

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.grade) return alert("Please choose a grade (1-9).");

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      if (res.ok) {
        alert("Student registered!");
        // Clear form
        setFormData({
          fullName: "",
          dob: "",
          gender: "",
          email: "",
          phone: "",
          address: "",
          grade: "",
          parentName: "",
          parentPhone: "",
        });
        fetchStudents(filterGrade);
      } else {
        alert("Failed: " + (result.message || "Unknown error"));
      }
    } catch (err) {
      console.error(err);
      alert("Server error — try again.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow mt-8">
      <h2 className="text-2xl font-semibold text-[#fa7537] mb-4">
        Student Admission Form
      </h2>

      <div className="mt-6">
        <h3 className="font-semibold mb-2">Registered Students</h3>

        <label className="block mb-2">
          Filter by Grade:
          <select
            className="ml-2 border p-1"
            value={filterGrade}
            onChange={(e) => setFilterGrade(e.target.value)}
          >
            <option value="all">All</option>
            {gradeOptions.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>

        {loading ? (
          <p>Loading…</p>
        ) : students.length === 0 ? (
          <p>No students found.</p>
        ) : (
          <div className="overflow-auto">
            <table className="min-w-full text-sm border">
              <thead className="bg-[#fa7537] text-white">
                <tr>
                  <th className="p-2 border">#</th>
                  <th className="p-2 border">Name</th>
                  <th className="p-2 border">DOB</th>
                  <th className="p-2 border">Gender</th>
                  <th className="p-2 border">Phone</th>
                  <th className="p-2 border">Grade</th>
                  <th className="p-2 border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s, i) => (
                  <tr key={s.id} className="text-center">
                    <td className="p-2 border">{i + 1}</td>
                    <td className="p-2 border">{s.fullName}</td>
                    <td className="p-2 border">{s.dob}</td>
                    <td className="p-2 border">{s.gender}</td>
                    <td className="p-2 border">{s.phone}</td>
                    <td className="p-2 border">{s.grade}</td>
                    <td className="p-2 border">
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
