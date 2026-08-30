import { useEffect, useState } from "react"
import api from "../services/api"

function Deficit() {
  const [supplies, setSupplies] = useState([])
  const [shelters, setShelters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [suppliesResponse, sheltersResponse] =
          await Promise.all([
            api.get("/supplies"),
            api.get("/shelters"),
          ])

        setSupplies(suppliesResponse.data)
        setShelters(sheltersResponse.data)
      } catch (err) {
        console.error(err)
        setError("Failed to load deficit data.")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const getShelterName = (shelterId) => {
    const shelter = shelters.find(
      (shelter) => Number(shelter.id) === Number(shelterId)
    )

    return shelter ? shelter.name : "Unknown Shelter"
  }

  const totalRequired = supplies.reduce(
    (total, supply) => total + Number(supply.required || 0),
    0
  )

  const totalDelivered = supplies.reduce(
    (total, supply) => total + Number(supply.delivered || 0),
    0
  )

  const totalDeficit = Math.max(
    totalRequired - totalDelivered,
    0
  )

  return (
    <main className="p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Supply Deficit Summary
        </h1>

        <p className="text-slate-600 mt-1">
          Monitor shortages across all relief shelters.
        </p>
      </div>


      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

        <div className="bg-white rounded-xl p-5 shadow-sm border">
          <p className="text-sm text-slate-500">
            Total Required
          </p>

          <h2 className="text-3xl font-bold text-orange-600 mt-2">
            {totalRequired}
          </h2>
        </div>


        <div className="bg-white rounded-xl p-5 shadow-sm border">
          <p className="text-sm text-slate-500">
            Total Delivered
          </p>

          <h2 className="text-3xl font-bold text-green-600 mt-2">
            {totalDelivered}
          </h2>
        </div>


        <div className="bg-white rounded-xl p-5 shadow-sm border">
          <p className="text-sm text-slate-500">
            Total Deficit
          </p>

          <h2 className="text-3xl font-bold text-red-600 mt-2">
            {totalDeficit}
          </h2>
        </div>

      </div>


      {/* Loading */}
      {loading && (
        <p className="text-slate-500">
          Loading deficit data...
        </p>
      )}


      {/* Error */}
      {error && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}


      {/* Deficit Table */}
      {!loading && !error && (
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-slate-50 border-b">

                <tr>

                  <th className="text-left px-5 py-4 text-sm font-semibold text-slate-700">
                    Shelter
                  </th>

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

                </tr>

              </thead>


              <tbody>

                {supplies.map((supply) => {

                  const deficit = Math.max(
                    Number(supply.required || 0) -
                    Number(supply.delivered || 0),
                    0
                  )

                  return (
                    <tr
                      key={supply.id}
                      className="border-b last:border-b-0"
                    >

                      <td className="px-5 py-4 font-medium text-slate-800">
                        {getShelterName(supply.shelterId)}
                      </td>

                      <td className="px-5 py-4 text-slate-700">
                        {supply.item}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {supply.required}
                      </td>

                      <td className="px-5 py-4 text-green-600 font-medium">
                        {supply.delivered}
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

export default Deficit