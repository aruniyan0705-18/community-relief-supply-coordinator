import { useEffect, useState } from "react"
import api from "../services/api"

function Shelters() {
  const [shelters, setShelters] = useState([])
  const [supplies, setSupplies] = useState([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sheltersResponse, suppliesResponse] =
          await Promise.all([
            api.get("/shelters"),
            api.get("/supplies"),
          ])

        setShelters(sheltersResponse.data)
        setSupplies(suppliesResponse.data)
      } catch (err) {
        console.error(err)
        setError("Failed to load shelter data.")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const filteredShelters = shelters.filter((shelter) => {
    const searchText = search.toLowerCase()

    return (
      shelter.name?.toLowerCase().includes(searchText) ||
      shelter.location?.toLowerCase().includes(searchText)
    )
  })

  const getShelterSupplies = (shelterId) => {
    return supplies.filter(
      (supply) =>
        Number(supply.shelterId) === Number(shelterId)
    )
  }

  return (
    <main className="p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Relief Shelters
        </h1>

        <p className="text-slate-600 mt-1">
          View shelters and their current relief supply status.
        </p>
      </div>


      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search shelter or location..."
          className="w-full md:w-96 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-slate-400"
        />
      </div>


      {/* Loading */}
      {loading && (
        <p className="text-slate-500">
          Loading shelters...
        </p>
      )}


      {/* Error */}
      {error && (
        <p className="text-red-600">
          {error}
        </p>
      )}


      {/* Shelter List */}
      {!loading && !error && (
        <>
          {filteredShelters.length === 0 ? (

            <div className="bg-white border rounded-xl p-6 text-center">
              <p className="text-slate-500">
                No shelters found.
              </p>
            </div>

          ) : (

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

              {filteredShelters.map((shelter) => {

                const shelterSupplies =
                  getShelterSupplies(shelter.id)

                return (

                  <div
                    key={shelter.id}
                    className="bg-white rounded-xl shadow-sm border p-5"
                  >

                    {/* Shelter Header */}
                    <div className="flex items-start justify-between gap-3">

                      <div>
                        <h2 className="text-lg font-bold text-slate-800">
                          {shelter.name}
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                          {shelter.location}
                        </p>
                      </div>


                      {/* Priority Badge */}
                      <span
                        className={
                          shelter.priority === "High"
                            ? "bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold"
                            : shelter.priority === "Low"
                            ? "bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold"
                            : "bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold"
                        }
                      >
                        {shelter.priority || "Medium"}
                      </span>

                    </div>


                    {/* Capacity */}
                    <div className="mt-4">

                      <p className="text-sm text-slate-500">
                        Capacity
                      </p>

                      <p className="text-slate-700 font-medium">
                        {shelter.capacity || 0} people
                      </p>

                    </div>


                    {/* Supplies */}
                    <div className="mt-5">

                      <h3 className="font-semibold text-slate-800 mb-3">
                        Supply Status
                      </h3>


                      {shelterSupplies.length === 0 ? (

                        <p className="text-sm text-slate-500">
                          No supply requirements recorded.
                        </p>

                      ) : (

                        <div className="space-y-4">

                          {shelterSupplies.map((supply) => {

                            const required =
                              Number(supply.required || 0)

                            const delivered =
                              Number(supply.delivered || 0)

                            const deficit =
                              Math.max(
                                required - delivered,
                                0
                              )

                            const progress =
                              required > 0
                                ? Math.min(
                                    Math.round(
                                      (delivered / required) * 100
                                    ),
                                    100
                                  )
                                : 0

                            return (

                              <div
                                key={supply.id}
                                className="border rounded-lg p-4"
                              >

                                {/* Item Header */}
                                <div className="flex items-center justify-between">

                                  <p className="font-medium text-slate-700">
                                    {supply.item}
                                  </p>

                                  <span
                                    className={
                                      deficit > 0
                                        ? "text-red-600 text-sm font-semibold"
                                        : "text-green-600 text-sm font-semibold"
                                    }
                                  >
                                    {deficit > 0
                                      ? `Deficit: ${deficit}`
                                      : "Complete"}
                                  </span>

                                </div>


                                {/* Numbers */}
                                <div className="grid grid-cols-2 gap-4 mt-3">

                                  <div>
                                    <p className="text-xs text-slate-500">
                                      Required
                                    </p>

                                    <p className="font-semibold text-slate-700">
                                      {required}
                                    </p>
                                  </div>


                                  <div>
                                    <p className="text-xs text-slate-500">
                                      Delivered
                                    </p>

                                    <p className="font-semibold text-green-600">
                                      {delivered}
                                    </p>
                                  </div>

                                </div>


                                {/* Progress */}
                                <div className="mt-4">

                                  <div className="flex justify-between text-xs mb-1">

                                    <span className="text-slate-500">
                                      Delivery Progress
                                    </span>

                                    <span className="font-semibold text-slate-700">
                                      {progress}%
                                    </span>

                                  </div>


                                  <div className="w-full bg-slate-200 rounded-full h-2">

                                    <div
                                      className="bg-green-500 h-2 rounded-full transition-all"
                                      style={{
                                        width: `${progress}%`,
                                      }}
                                    />

                                  </div>

                                </div>

                              </div>

                            )
                          })}

                        </div>

                      )}

                    </div>


                    {/* Shelter ID */}
                    <div className="mt-5 pt-4 border-t">

                      <p className="text-xs text-slate-400">
                        Shelter ID: {shelter.id}
                      </p>

                    </div>

                  </div>

                )
              })}

            </div>

          )}
        </>
      )}

    </main>
  )
}

export default Shelters