import { useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../services/api"

function AddShelter() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    capacity: "",
    priority: "Medium",
  })

  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setMessage("")
    setError("")

    if (
      !formData.name ||
      !formData.location ||
      !formData.capacity
    ) {
      setError("Please fill all required fields.")
      return
    }

    try {
      await api.post("/shelters", {
        name: formData.name,
        location: formData.location,
        capacity: Number(formData.capacity),
        priority: formData.priority,
      })

      setMessage("Shelter added successfully.")

      setFormData({
        name: "",
        location: "",
        capacity: "",
        priority: "Medium",
      })

    } catch (err) {
      console.error(err)
      setError("Failed to add shelter.")
    }
  }

  return (
    <main className="p-6">

      <div className="max-w-2xl">

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-800">
            Add Relief Shelter
          </h1>

          <p className="text-slate-600 mt-1">
            Register a new emergency relief shelter.
          </p>
        </div>


        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow-sm border p-6"
        >

          {/* Shelter Name */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Shelter Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Example: Government School Relief Camp"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-slate-400"
            />

          </div>


          {/* Location */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Location
            </label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Example: Ramanathapuram"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-slate-400"
            />

          </div>


          {/* Capacity */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Capacity
            </label>

            <input
              type="number"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              placeholder="Example: 500"
              min="1"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-slate-400"
            />

          </div>


          {/* Priority */}
          <div className="mb-6">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Emergency Priority
            </label>

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-slate-400"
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

          </div>


          {/* Success */}
          {message && (
            <div className="mb-4 bg-green-50 text-green-700 px-4 py-3 rounded-lg">
              {message}
            </div>
          )}


          {/* Error */}
          {error && (
            <div className="mb-4 bg-red-50 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}


          {/* Buttons */}
          <div className="flex gap-3">

            <button
              type="submit"
              className="bg-slate-900 text-white px-5 py-3 rounded-lg hover:bg-slate-800 transition"
            >
              Add Shelter
            </button>

            <button
              type="button"
              onClick={() => navigate("/shelters")}
              className="bg-slate-200 text-slate-800 px-5 py-3 rounded-lg hover:bg-slate-300 transition"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </main>
  )
}

export default AddShelter