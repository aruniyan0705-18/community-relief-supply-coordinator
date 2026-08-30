import { useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

function Navbar() {
  const { role } = useAuth()
  const location = useLocation()

  const getPageTitle = () => {
    switch (location.pathname) {
      case "/":
        return "Dashboard"
      case "/shelters":
        return "Relief Shelters"
      case "/add-shelter":
        return "Add Shelter"
      case "/priority":
        return "Emergency Priority"
      case "/deficit":
        return "Supply Deficit"
      case "/required-items":
        return "Required Items"
      case "/delivered-items":
        return "Delivered Items"
      case "/login":
        return "Login"
      default:
        return "Community Relief"
    }
  }

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4">

      <div className="flex items-center justify-between">

        {/* Page Title */}
        <div>
          <h1 className="text-xl font-bold text-slate-800">
            {getPageTitle()}
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Community Relief Supply Coordinator
          </p>
        </div>


        {/* Right Side */}
        <div className="flex items-center gap-4">

          {/* Role Badge */}
          {role && (
            <div className="hidden sm:block text-right">

              <p className="text-xs text-slate-400">
                Current Role
              </p>

              <p className="text-sm font-semibold text-slate-700">
                {role}
              </p>

            </div>
          )}


          {/* User Avatar */}
          <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold">
            {role === "Relief Officer" ? "RO" : "V"}
          </div>

        </div>

      </div>

    </header>
  )
}

export default Navbar