// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import StudentForm from "./pages/StudentForm";
import Navbar from "./Navbar";
import Classes from "./Classes";
import ClassDetail from "./pages/ClassDetails";
import Principal from "./pages/Principal";
import { AuthProvider, useAuth } from "./auth/AuthContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ClassPage from "./ClassPage";


function RequireAuth({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
   
      <>
      <AuthProvider>
        <Navbar/>
        <main className="max-w-6xl mx-auto p-6">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/students" element={
              <RequireAuth>
                <StudentForm/>
              </RequireAuth>
            } />
            <Route path="/classes" element={
              <RequireAuth>
                <Classes/>
              </RequireAuth>
            } />
            <Route path="/classes/:grade" element={
              <RequireAuth>
                <ClassDetail/>
              </RequireAuth>
            } />
            <Route path="/principal" element={
              <RequireAuth>
                <Principal/>
              </RequireAuth>
            } />
             <Route path="/classes/:grade" element={<ClassPage/>} />
          </Routes>
        </main>
        </AuthProvider>
      </>
   
  );
}
