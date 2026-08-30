import { motion } from "framer-motion"

function ShelterCard({ shelter }) {
  const priorityStyles = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-orange-100 text-orange-700",
    Low: "bg-green-100 text-green-700",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -3 }}
      className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition"
    >

      <div className="flex items-start justify-between gap-3">

        <div>
          <h3 className="text-lg font-semibold text-slate-800">
            {shelter.name}
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            {shelter.location}
          </p>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            priorityStyles[shelter.priority]
          }`}
        >
          {shelter.priority}
        </span>

      </div>


      <div className="mt-5 pt-4 border-t">

        <p className="text-sm text-slate-500">
          Shelter Capacity
        </p>

        <p className="text-xl font-bold text-slate-800 mt-1">
          {shelter.capacity}
        </p>

      </div>


      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-5 bg-slate-900 text-white py-2.5 rounded-lg hover:bg-slate-800 transition"
      >
        View Details
      </motion.button>

    </motion.div>
  )
}

export default ShelterCard