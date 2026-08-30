import { useEffect, useState } from "react"
import api from "../services/api"

function RequiredItems() {
  const [shelters, setShelters] = useState([])
  const [formData, setFormData] = useState({
    shelterId: "",
    item: "",
    required: "",
  })

  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchShelters = async () => {
      try {
        const response = await api.get("/shelters")
        setShelters(response.data)
      } catch (err) {
        console.error(err)
        setError("Failed to load shelters.")
      }
    }

    fetchShelters()
  }, [])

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
      !formData.shelterId ||
      !formData.item ||
      !formData.required
    ) {
      setError("Please fill all fields.")
      return
    }

    try {
      await api.post("/supplies", {
        shelterId: Number(formData.shelterId),
        item: formData.item,
        required: Number(formData.required),
        delivered: 0,
      })

      setMessage("Required item added successfully.")

      setFormData({
        shelterId: "",
        item: "",
        required: "",
      })

    } catch (err) {
      console.error(err)
      setError("Failed to add required item.")
    }
  }

  return (
    <main className="p-6">

      <div className="max-w-2xl">

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-800">
            Required Relief Items
          </h1>

          <p className="text-slate-600 mt-1">
            Volunteers can record items required at relief shelters.
          </p>
        </div>


        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow-sm border p-6"
        >

          {/* Shelter */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Select Shelter
            </label>

            <select
              name="shelterId"
              value={formData.shelterId}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 outline-none"
            >

              <option value="">
                Select a shelter
              </option>

              {shelters.map((shelter) => (
                <option
                  key={shelter.id}
                  value={shelter.id}
                >
                  {shelter.name}
                </option>
              ))}

            </select>

          </div>


          {/* Item */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Item Name
            </label>

            <input
              type="text"
              name="item"
              value={formData.item}
              onChange={handleChange}
              placeholder="Example: Food Pack"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-slate-400"
            />

          </div>


          {/* Required Quantity */}
          <div className="mb-6">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Required Quantity
            </label>

            <input
              type="number"
              name="required"
              value={formData.required}
              onChange={handleChange}
              placeholder="Example: 100"
              min="1"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-slate-400"
            />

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


          <button
            type="submit"
            className="bg-slate-900 text-white px-5 py-3 rounded-lg hover:bg-slate-800 transition"
          >
            Add Required Item
          </button>

        </form>

      </div>

    </main>
  )
}

export default RequiredItems