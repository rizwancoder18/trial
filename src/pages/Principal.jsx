import React, { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";

export default function Principal() {
  const { token, user } = useAuth();
  const [teachers, setTeachers] = useState([]);

  // existing teacher state
  const [newName, setNewName] = useState("");
  const [newId, setNewId] = useState("");
  const [assignTeacherId, setAssignTeacherId] = useState("");
  const [assignGrade, setAssignGrade] = useState(1);

  // NEW: student form state
  const [studentData, setStudentData] = useState({
    fullName: "",
    dob: "",
    gender: "",
    phone: "",
    grade: "",
    parentName: "",
    parentPhone: "",
  });

  useEffect(() => {
    if (user?.role === "principal") fetchTeachers();
    // eslint-disable-next-line
  }, [user]);

  const fetchTeachers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/teachers", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setTeachers(data);
    } catch (err) {
      console.error(err);
    }
  };

  const createTeacher = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/teachers", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName, id: newId }),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.message || "Error");
      setNewName(""); setNewId("");
      fetchTeachers();
      alert("Teacher created. Give this ID to the teacher.");
    } catch (err) {
      console.error(err);
    }
  };

  const assign = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/assign", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ teacherId: assignTeacherId, grade: assignGrade }),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.message || "Error");
      fetchTeachers();
      alert("Assigned");
    } catch (err) {
      console.error(err);
    }
  };

  // ---------- NEW: create student ----------
  const createStudent = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/students", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(studentData),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.message || "Error adding student");
      alert("Student registered!");
      setStudentData({
        fullName: "",
        dob: "",
        gender: "",
        phone: "",
        grade: "",
        parentName: "",
        parentPhone: "",
      });
    } catch (err) {
      console.error(err);
      alert("Server error while adding student");
    }
  };

  if (user?.role !== "principal") {
    return <p className="text-gray-600">Only the principal can access this page.</p>;
  }

  return (
    <div className="max-w-3xl mx-auto mt-6">
      <h2 className="text-2xl font-bold mb-4" style={{ color: "#fa7537" }}>
        Principal Dashboard
      </h2>

      {/* ---- Existing Teacher Sections ---- */}
      <section className="bg-white p-4 rounded shadow mb-6">
        <h3 className="font-semibold mb-2">Create Teacher</h3>
        <form onSubmit={createTeacher} className="flex gap-2 flex-wrap">
          <input value={newName} onChange={(e)=>setNewName(e.target.value)}
                 placeholder="Teacher name" required className="border rounded px-2 py-1" />
          <input value={newId} onChange={(e)=>setNewId(e.target.value)}
                 placeholder="Unique teacher ID" required className="border rounded px-2 py-1" />
          <button type="submit"
                  className="px-3 py-1 rounded text-white"
                  style={{ backgroundColor: "#fa7537" }}>Create</button>
        </form>
      </section>

      <section className="bg-white p-4 rounded shadow mb-6">
        <h3 className="font-semibold mb-2">Assign Teacher to Class</h3>
        <form onSubmit={assign} className="flex gap-2 items-center flex-wrap">
          <select value={assignTeacherId} onChange={(e)=>setAssignTeacherId(e.target.value)}
                  required className="border rounded px-2 py-1">
            <option value="">Select teacher</option>
            {teachers.map(t => <option key={t.id} value={t.id}>{t.name} — {t.id}</option>)}
          </select>
          <select value={assignGrade} onChange={(e)=>setAssignGrade(Number(e.target.value))}
                  className="border rounded px-2 py-1">
            {Array.from({length:9}, (_,i)=>i+1).map(g => <option key={g} value={g}>Class {g}</option>)}
          </select>
          <button type="submit"
                  className="px-3 py-1 rounded text-white"
                  style={{ backgroundColor: "#fa7537" }}>Assign</button>
        </form>
      </section>

      <section className="bg-white p-4 rounded shadow mb-6">
        <h3 className="font-semibold mb-2">All Teachers</h3>
        {teachers.length === 0 ? <p>No teachers yet</p> : (
          <ul className="space-y-2">
            {teachers.map(t => (
              <li key={t.id} className="p-2 border rounded">
                <div className="font-medium">
                  {t.name} <span className="text-sm text-gray-500">({t.id})</span>
                </div>
                <div className="text-sm text-gray-600">
                  Classes: {(t.classes || []).join(", ") || "none"}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ---- NEW Add Student Section ---- */}
      <section className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Add Student</h3>
        <form onSubmit={createStudent} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input className="border rounded px-2 py-1"
                 placeholder="Full Name"
                 value={studentData.fullName}
                 onChange={e=>setStudentData(s=>({...s, fullName:e.target.value}))} required />
          <input className="border rounded px-2 py-1"
                 type="date"
                 value={studentData.dob}
                 onChange={e=>setStudentData(s=>({...s, dob:e.target.value}))} required />
          <select className="border rounded px-2 py-1"
                  value={studentData.gender}
                  onChange={e=>setStudentData(s=>({...s, gender:e.target.value}))} required>
            <option value="">Gender</option>
            <option>Male</option><option>Female</option>
          </select>
          <input className="border rounded px-2 py-1"
                 placeholder="Phone"
                 value={studentData.phone}
                 onChange={e=>setStudentData(s=>({...s, phone:e.target.value}))} />
          <select className="border rounded px-2 py-1"
                  value={studentData.grade}
                  onChange={e=>setStudentData(s=>({...s, grade:e.target.value}))} required>
            <option value="">Select Class</option>
            {Array.from({length:9}, (_,i)=>i+1).map(g => (
              <option key={g} value={g}>Class {g}</option>
            ))}
          </select>
          <input className="border rounded px-2 py-1"
                 placeholder="Parent Name"
                 value={studentData.parentName}
                 onChange={e=>setStudentData(s=>({...s, parentName:e.target.value}))} />
          <input className="border rounded px-2 py-1"
                 placeholder="Parent Phone"
                 value={studentData.parentPhone}
                 onChange={e=>setStudentData(s=>({...s, parentPhone:e.target.value}))} />
          <button type="submit"
                  className="col-span-full px-3 py-2 rounded text-white"
                  style={{ backgroundColor: "#fa7537" }}>Add Student</button>
        </form>
      </section>
    </div>
  );
}
