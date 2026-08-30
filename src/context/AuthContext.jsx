import { createContext, useContext, useState } from "react"

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [role, setRole] = useState(
    localStorage.getItem("userRole") || ""
  )

  const login = (selectedRole) => {
    localStorage.setItem("userRole", selectedRole)
    setRole(selectedRole)
  }

  const logout = () => {
    localStorage.removeItem("userRole")
    setRole("")
  }

  return (
    <AuthContext.Provider
      value={{
        role,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}