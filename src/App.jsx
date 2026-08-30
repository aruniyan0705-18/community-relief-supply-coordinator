import { useEffect, useState } from "react"
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { useQuery } from "@tanstack/react-query"


import ProtectedRoute from "./components/ProtectedRoute"
import Sidebar from "./components/Sidebar"
import Navbar from "./components/Navbar"
import ShelterCard from "./components/ShelterCard"

import { getShelters, getSupplies } from "./services/api"

import Shelters from "./pages/Shelters"
import Login from "./pages/Login"
import AddShelter from "./pages/AddShelter"
import RequiredItems from "./pages/RequiredItems"
import DeliveredItems from "./pages/DeliveredItems"
import Priority from "./pages/Priority"
import Deficit from "./pages/Deficit"

import { AuthProvider } from "./context/AuthContext"


function Dashboard({
  shelters,
  supplies,
  loading,
  error,
}) {
  const navigate = useNavigate()

  const totalItemsNeeded = supplies.reduce(
    (total, supply) => total + Number(supply.required || 0),
    0
  )

  const totalItemsDelivered = supplies.reduce(
    (total, supply) => total + Number(supply.delivered || 0),
    0
  )

  const totalDeficit = Math.max(
    totalItemsNeeded - totalItemsDelivered,
    0
  )

  const highPriorityShelters = shelters.filter(
    (shelter) => shelter.priority === "High"
  )

  const deliveryProgress =
    totalItemsNeeded > 0
      ? Math.min(
          Math.round(
            (totalItemsDelivered / totalItemsNeeded) * 100
          ),
          100
        )
      : 0

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="p-6"
    >

      {/* Dashboard Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h2>

        <p className="text-slate-600 mt-1">
          Overview of community relief supplies and shelters.
        </p>
      </div>


      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5">

        {/* Total Shelters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
        >
          <p className="text-sm text-slate-500">
            Total Shelters
          </p>

          <h3 className="text-3xl font-bold text-slate-800 mt-2">
            {shelters.length}
          </h3>
        </motion.div>


        {/* High Priority */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
        >
          <p className="text-sm text-slate-500">
            High Priority
          </p>

          <h3 className="text-3xl font-bold text-red-600 mt-2">
            {highPriorityShelters.length}
          </h3>
        </motion.div>


        {/* Items Needed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
        >
          <p className="text-sm text-slate-500">
            Items Needed
          </p>

          <h3 className="text-3xl font-bold text-orange-600 mt-2">
            {totalItemsNeeded}
          </h3>
        </motion.div>


        {/* Items Delivered */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
        >
          <p className="text-sm text-slate-500">
            Items Delivered
          </p>

          <h3 className="text-3xl font-bold text-green-600 mt-2">
            {totalItemsDelivered}
          </h3>
        </motion.div>


        {/* Supply Deficit */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
        >
          <p className="text-sm text-slate-500">
            Supply Deficit
          </p>

          <h3 className="text-3xl font-bold text-red-600 mt-2">
            {totalDeficit}
          </h3>

          <p className="text-xs text-slate-500 mt-2">
            Items still required
          </p>
        </motion.div>

      </div>


      {/* High Priority Shelters */}
      <div className="mt-8">

        <div className="flex items-center justify-between mb-5">

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              High Priority Shelters
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Shelters that currently require urgent attention.
            </p>
          </div>

          <button
            onClick={() => navigate("/priority")}
            className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700 transition"
          >
            Manage Priority
          </button>

        </div>


        {highPriorityShelters.length === 0 ? (

          <div className="bg-white rounded-xl border p-5">
            <p className="text-slate-500">
              No high priority shelters currently.
            </p>
          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {highPriorityShelters.map((shelter) => (

              <div
                key={shelter.id}
                className="bg-white rounded-xl border border-red-200 p-5"
              >

                <div className="flex items-center justify-between gap-3">

                  <div>
                    <h3 className="font-bold text-slate-800">
                      {shelter.name}
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                      {shelter.location}
                    </p>
                  </div>

                  <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">
                    HIGH
                  </span>

                </div>

                <div className="mt-4">
                  <p className="text-sm text-slate-500">
                    Capacity
                  </p>

                  <p className="text-slate-700 font-medium">
                    {shelter.capacity || 0} people
                  </p>
                </div>

              </div>

            ))}

          </div>

        )}

      </div>


      {/* Volunteer Supply Overview */}
      <div className="mt-8">

        <div className="flex items-center justify-between mb-5">

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Supply Overview
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Current status of relief supplies.
            </p>
          </div>

          <button
            onClick={() => navigate("/delivered-items")}
            className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 transition"
          >
            Update Delivery
          </button>

        </div>


        {/* Supply Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {/* Required */}
          <div className="bg-white rounded-xl p-5 shadow-sm border">

            <p className="text-sm text-slate-500">
              Total Items Required
            </p>

            <h3 className="text-3xl font-bold text-orange-600 mt-2">
              {totalItemsNeeded}
            </h3>

          </div>


          {/* Delivered */}
          <div className="bg-white rounded-xl p-5 shadow-sm border">

            <p className="text-sm text-slate-500">
              Total Items Delivered
            </p>

            <h3 className="text-3xl font-bold text-green-600 mt-2">
              {totalItemsDelivered}
            </h3>

          </div>


          {/* Pending */}
          <div className="bg-white rounded-xl p-5 shadow-sm border">

            <p className="text-sm text-slate-500">
              Pending Supplies
            </p>

            <h3 className="text-3xl font-bold text-red-600 mt-2">
              {totalDeficit}
            </h3>

            <p className="text-xs text-slate-500 mt-2">
              Items still required
            </p>

          </div>

        </div>


        {/* Overall Delivery Progress */}
        <div className="bg-white rounded-xl border p-5 mt-5">

          <div className="flex justify-between mb-2">

            <p className="text-sm font-medium text-slate-700">
              Overall Delivery Progress
            </p>

            <p className="text-sm font-bold text-slate-800">
              {deliveryProgress}%
            </p>

          </div>


          <div className="w-full bg-slate-200 rounded-full h-3">

            <div
              className="bg-green-500 h-3 rounded-full transition-all"
              style={{
                width: `${deliveryProgress}%`,
              }}
            />

          </div>

        </div>

      </div>


      {/* Relief Shelters */}
      <div className="mt-8">

        <div className="flex items-center justify-between mb-5">

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Relief Shelters
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Current list of registered relief shelters.
            </p>
          </div>


          {/* View All Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/shelters")}
            className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-slate-800 transition"
          >
            View All
      </motion.button>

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


        {/* Shelter Cards */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {shelters.map((shelter) => (
              <ShelterCard
                key={shelter.id}
                shelter={shelter}
              />
            ))}

          </div>
        )}

      </div>

    </motion.main>
  )
}


function App() {

  const {
  data: shelters = [],
  isLoading: sheltersLoading,
  error: sheltersError,
} = useQuery({
  queryKey: ["shelters"],
  queryFn: async () => {
    const response = await getShelters()
    return response.data
  },
  refetchOnWindowFocus: true,
  staleTime: 30000,
})


const {
  data: supplies = [],
  isLoading: suppliesLoading,
  error: suppliesError,
} = useQuery({
  queryKey: ["supplies"],
  queryFn: async () => {
    const response = await getSupplies()
    return response.data
  },
  refetchOnWindowFocus: true,
  staleTime: 30000,
})


const loading = sheltersLoading || suppliesLoading

const error =
  sheltersError || suppliesError
    ? "Failed to load relief data"
    : ""


  return (
    <AuthProvider>

      <BrowserRouter>

        <div className="min-h-screen bg-slate-100 flex">

          {/* Sidebar */}
          <Sidebar />

          <div className="flex-1">

            {/* Navbar */}
            <Navbar />

            <Routes>

              {/* Login */}
              <Route
                path="/login"
                element={<Login />}
              />


              {/* Dashboard */}
              <Route
                path="/"
                element={
                  <Dashboard
                    shelters={shelters}
                    supplies={supplies}
                    loading={loading}
                    error={error}
                  />
                }
              />


              {/* Shelters */}
              <Route
                path="/shelters"
                element={<Shelters />}
              />


              {/* Add Shelter - Relief Officer Only */}
              <Route
                path="/add-shelter"
                element={
                  <ProtectedRoute allowedRole="Relief Officer">
                    <AddShelter />
                  </ProtectedRoute>
                }
              />


              {/* Emergency Priority - Relief Officer Only */}
              <Route
                path="/priority"
                element={
                  <ProtectedRoute allowedRole="Relief Officer">
                    <Priority />
                  </ProtectedRoute>
                }
              />


              {/* Supply Deficit - Relief Officer Only */}
              <Route
                path="/deficit"
                element={
                  <ProtectedRoute allowedRole="Relief Officer">
                    <Deficit />
                  </ProtectedRoute>
                }
              />


              {/* Required Items - Volunteer Only */}
              <Route
                path="/required-items"
                element={
                  <ProtectedRoute allowedRole="Volunteer">
                    <RequiredItems />
                  </ProtectedRoute>
                }
              />


              {/* Delivered Items - Volunteer Only */}
              <Route
                path="/delivered-items"
                element={
                  <ProtectedRoute allowedRole="Volunteer">
                    <DeliveredItems />
                  </ProtectedRoute>
                }
              />

            </Routes>

          </div>

        </div>

      </BrowserRouter>

    </AuthProvider>
  )
}


export default App