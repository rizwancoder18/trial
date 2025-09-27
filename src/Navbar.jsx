import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <NavLink
            to="/"
            className="text-lg font-bold"
            style={{ color: "#fa7537" }}
          >
            School Portal
          </NavLink>

          {user && user.role === "principal" && (
            <>
              <NavLink to="/classes" className="text-gray-700">
                Classes
              </NavLink>
              <NavLink to="/students" className="text-gray-700">
                All Students
              </NavLink>
              <NavLink to="/principal" className="text-gray-700">
                Admin
              </NavLink>
            </>
          )}

          {user && user.role === "teacher" && (
            <>
              <NavLink to="/classes" className="text-gray-700">
                My Classes
              </NavLink>
              {/* If you later add a page to view past attendance: */}
              {/* <NavLink to="/attendance" className="text-gray-700">
                Attendance
              </NavLink> */}
            </>
          )}
        </div>

        <div>
          {!user ? (
            <button
              onClick={() => nav("/login")}
              className="px-3 py-1 rounded"
              style={{ backgroundColor: "#fa7537", color: "white" }}
            >
              Sign in
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <div className="text-sm text-gray-700">
                {user.name} ({user.role})
              </div>
              <button
                onClick={() => {
                  logout();
                  nav("/login");
                }}
                className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
