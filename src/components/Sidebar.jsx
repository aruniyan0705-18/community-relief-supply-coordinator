import { NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

function Sidebar() {
  const { role, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      isActive
        ? "bg-slate-700 text-white shadow-sm"
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }`

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-5 flex flex-col">

      {/* Logo / Application Name */}
      <div className="mb-8">

        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-lg bg-white text-slate-900 flex items-center justify-center font-bold text-lg">
            CR
          </div>

          <div>
            <h1 className="text-lg font-bold">
              Community Relief
            </h1>

            <p className="text-xs text-slate-400">
              Supply Coordinator
            </p>
          </div>

        </div>

      </div>


      {/* Current Role */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 mb-6">

        <p className="text-xs text-slate-400 uppercase tracking-wide">
          Logged in as
        </p>

        <div className="flex items-center gap-2 mt-2">

          <div className="w-2 h-2 rounded-full bg-green-400" />

          <p className="font-semibold text-sm">
            {role || "Guest"}
          </p>

        </div>

      </div>


      {/* Navigation */}
      <nav className="space-y-2">

        {/* Dashboard */}
        <NavLink
          to="/"
          className={linkClass}
        >
          <span>📊</span>
          <span>Dashboard</span>
        </NavLink>


        {/* Relief Shelters */}
        <NavLink
          to="/shelters"
          className={linkClass}
        >
          <span>🏠</span>
          <span>Relief Shelters</span>
        </NavLink>


        {/* Relief Officer Menu */}
        {role === "Relief Officer" && (
          <>
            <NavLink
              to="/add-shelter"
              className={linkClass}
            >
              <span>➕</span>
              <span>Add Shelter</span>
            </NavLink>

            <NavLink
              to="/priority"
              className={linkClass}
            >
              <span>🚨</span>
              <span>Emergency Priority</span>
            </NavLink>

            <NavLink
              to="/deficit"
              className={linkClass}
            >
              <span>📉</span>
              <span>Supply Deficit</span>
            </NavLink>
          </>
        )}


        {/* Volunteer Menu */}
        {role === "Volunteer" && (
          <>
            <NavLink
              to="/required-items"
              className={linkClass}
            >
              <span>📦</span>
              <span>Required Items</span>
            </NavLink>

            <NavLink
              to="/delivered-items"
              className={linkClass}
            >
              <span>✅</span>
              <span>Delivered Items</span>
            </NavLink>
          </>
        )}

      </nav>


      {/* Bottom Section */}
      <div className="mt-auto pt-6">

        <div className="border-t border-slate-700 pt-5">

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium transition"
          >
            <span>↪</span>
            <span>Logout</span>
          </button>

        </div>

      </div>

    </aside>
  )
}

export default Sidebar