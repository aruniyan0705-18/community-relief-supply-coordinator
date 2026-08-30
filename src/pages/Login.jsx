import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

function Login() {
  const [role, setRole] = useState("Volunteer")

  const navigate = useNavigate()

  const { login } = useAuth()

  const handleLogin = () => {
    login(role)
    navigate("/")
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">

        <h1 className="text-2xl font-bold text-slate-800">
          Community Relief Coordinator
        </h1>

        <p className="text-slate-500 mt-2">
          Select your role to continue.
        </p>

        {/* Role Selection */}
        <div className="mt-6">

          <label className="block text-sm font-medium text-slate-700 mb-2">
            Select Role
          </label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 outline-none"
          >
            <option value="Volunteer">
              Volunteer
            </option>

            <option value="Relief Officer">
              Relief Officer
            </option>
          </select>

        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full mt-6 bg-slate-900 text-white py-3 rounded-lg hover:bg-slate-800 transition"
        >
          Continue
        </button>

      </div>

    </div>
  )
}

export default Login