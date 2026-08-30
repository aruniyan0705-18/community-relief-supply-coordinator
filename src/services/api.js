import axios from "axios"

const api = axios.create({
  baseURL: "http://localhost:5000",
})


// ===============================
// Shelter APIs
// ===============================

export const getShelters = () => {
  return api.get("/shelters")
}

export const addShelter = (shelter) => {
  return api.post("/shelters", shelter)
}

export const updateShelterPriority = (id, priority) => {
  return api.patch(`/shelters/${id}`, {
    priority,
  })
}


// ===============================
// Supply APIs
// ===============================

export const getSupplies = () => {
  return api.get("/supplies")
}

export const updateSupplyDelivered = (id, delivered) => {
  return api.patch(`/supplies/${id}`, {
    delivered,
  })
}


// ===============================
// Default API
// ===============================

export default api