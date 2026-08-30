import { useEffect, useState } from "react"
import api from "../services/api"

function Priority() {
  const [shelters, setShelters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")

  useEffect(() => {
    fetchShelters()
  }, [])

  const fetchShelters = async () => {
    try {
      const response = await api.get("/shelters")
      setShelters(response.data)
    } catch (err) {
      console.error(err)
      setError("Failed to load shelters.")
    } finally {
      setLoading(false)
    }
  }

  const updatePriority = async (id, priority) => {
    setMessage("")
    setError("")

    try {
      await api.patch(`/shelters/${id}`, {
        priority: priority,
      })

      setMessage("Emergency priority updated successfully.")

      await fetchShelters()
    } catch (err) {
      console.error(err)
      setError("Failed to update priority.")
    }
  }

  return (
    <main className="p-6">

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Emergency Priority
        </h1>

        <p className="text-slate-600 mt-1">
          Set the emergency priority level for each relief shelter.
        </p>
      </div>

      {loading && (
        <p className="text-slate-500">
          Loading shelters...
        </p>
      )}

      {error && (
        <div className="mb-4 bg-red-50 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {message && (
        <div className="mb-4 bg-green-50 text-green-700 px-4 py-3 rounded-lg">
          {message}
        </div>
      )}

      {!loading && (
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-slate-50 border-b">
                <tr>

                  <th className="text-left px-5 py-4 text-sm font-semibold text-slate-700">
                    Shelter
                  </th>

                  <th className="text-left px-5 py-4 text-sm font-semibold text-slate-700">
                    Location
                  </th>

                  <th className="text-left px-5 py-4 text-sm font-semibold text-slate-700">
                    Current Priority
                  </th>

                  <th className="text-left px-5 py-4 text-sm font-semibold text-slate-700">
                    Action
                  </th>

                </tr>
              </thead>

              <tbody>

                {shelters.map((shelter) => (

                  <tr
                    key={shelter.id}
                    className="border-b last:border-b-0"
                  >

                    <td className="px-5 py-4 font-medium text-slate-800">
                      {shelter.name}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {shelter.location}
                    </td>

                    <td className="px-5 py-4">

                      <select
                        value={shelter.priority || "Medium"}
                        onChange={(e) =>
                          updatePriority(
                            shelter.id,
                            e.target.value
                          )
                        }
                        className="border rounded-lg px-3 py-2 outline-none"
                      >

                        <option value="High">
                          High
                        </option>

                        <option value="Medium">
                          Medium
                        </option>

                        <option value="Low">
                          Low
                        </option>

                      </select>

                    </td>

                    <td className="px-5 py-4">

                      <span
                        className={
                          shelter.priority === "High"
                            ? "text-red-600 font-semibold"
                            : shelter.priority === "Low"
                            ? "text-green-600 font-semibold"
                            : "text-orange-600 font-semibold"
                        }
                      >
                        {shelter.priority || "Medium"}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>
      )}

    </main>
  )
}

export default Priority