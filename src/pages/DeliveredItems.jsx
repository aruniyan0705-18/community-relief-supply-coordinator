import { useEffect, useState } from "react"
import api from "../services/api"

function DeliveredItems() {
  const [supplies, setSupplies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")

  useEffect(() => {
    fetchSupplies()
  }, [])

  const fetchSupplies = async () => {
    try {
      const response = await api.get("/supplies")
      setSupplies(response.data)
    } catch (err) {
      console.error(err)
      setError("Failed to load supply data.")
    } finally {
      setLoading(false)
    }
  }

  const handleDeliveredChange = (id, value) => {
    setSupplies(
      supplies.map((supply) =>
        supply.id === id
          ? {
              ...supply,
              delivered: Number(value),
            }
          : supply
      )
    )
  }

  const updateDelivered = async (supply) => {
    setMessage("")
    setError("")

    if (supply.delivered < 0) {
      setError("Delivered quantity cannot be negative.")
      return
    }

    if (supply.delivered > supply.required) {
      setError(
        "Delivered quantity cannot be greater than required quantity."
      )
      return
    }

    try {
      await api.patch(`/supplies/${supply.id}`, {
        delivered: supply.delivered,
      })

      setMessage(`${supply.item} updated successfully.`)

      await fetchSupplies()
    } catch (err) {
      console.error(err)
      setError("Failed to update delivered quantity.")
    }
  }

  return (
    <main className="p-6">

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Delivered Items
        </h1>

        <p className="text-slate-600 mt-1">
          Update the quantity of relief items delivered to shelters.
        </p>
      </div>

      {loading && (
        <p className="text-slate-500">
          Loading supplies...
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
                    Item
                  </th>

                  <th className="text-left px-5 py-4 text-sm font-semibold text-slate-700">
                    Required
                  </th>

                  <th className="text-left px-5 py-4 text-sm font-semibold text-slate-700">
                    Delivered
                  </th>

                  <th className="text-left px-5 py-4 text-sm font-semibold text-slate-700">
                    Deficit
                  </th>

                  <th className="text-left px-5 py-4 text-sm font-semibold text-slate-700">
                    Action
                  </th>
                </tr>

              </thead>

              <tbody>

                {supplies.map((supply) => {

                  const deficit =
                    Math.max(
                      supply.required - supply.delivered,
                      0
                    )

                  return (
                    <tr
                      key={supply.id}
                      className="border-b last:border-b-0"
                    >

                      <td className="px-5 py-4 font-medium text-slate-800">
                        {supply.item}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {supply.required}
                      </td>

                      <td className="px-5 py-4">

                        <input
                          type="number"
                          min="0"
                          max={supply.required}
                          value={supply.delivered}
                          onChange={(e) =>
                            handleDeliveredChange(
                              supply.id,
                              e.target.value
                            )
                          }
                          className="w-28 border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-slate-400"
                        />

                      </td>

                      <td className="px-5 py-4">

                        <span
                          className={
                            deficit > 0
                              ? "text-red-600 font-semibold"
                              : "text-green-600 font-semibold"
                          }
                        >
                          {deficit}
                        </span>

                      </td>

                      <td className="px-5 py-4">

                        <button
                          onClick={() =>
                            updateDelivered(supply)
                          }
                          className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-slate-800 transition"
                        >
                          Update
                        </button>

                      </td>

                    </tr>
                  )
                })}

              </tbody>

            </table>

          </div>

        </div>
      )}

    </main>
  )
}

export default DeliveredItems