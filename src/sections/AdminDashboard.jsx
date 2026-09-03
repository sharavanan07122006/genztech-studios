import { motion } from "framer-motion";
import {
  FaChartLine,
  FaUsers,
  FaRobot,
  FaServer,
  FaArrowUp,
  FaCode,
  FaGlobe,
} from "react-icons/fa";

function AdminDashboard() {
  return (
    <section className="min-h-screen bg-slate-950 text-white pt-28 pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">

        {/* =========================
            HEADER
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

            <div>
              <p className="text-gray-400 text-sm mb-2">
                Welcome back 👋
              </p>

              <h1 className="text-3xl sm:text-4xl font-bold">
                Business Overview
              </h1>

              <p className="text-gray-400 mt-2">
                Monitor your GenZTech Studios activity and performance.
              </p>
            </div>

            {/* Live Status */}

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 w-fit">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />

              <span className="text-sm text-gray-300">
                Live Dashboard
              </span>
            </div>

          </div>
        </motion.div>


        {/* =========================
            MAIN STATS
        ========================== */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

          {/* Revenue */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition"
          >
            <div className="flex items-center justify-between mb-5">

              <div>
                <p className="text-gray-400 text-sm">
                  Revenue
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  ₹1K
                </h2>
              </div>

              <div className="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                <FaChartLine />
              </div>

            </div>

            <div className="flex items-center gap-2 text-sm text-cyan-400">
              <FaArrowUp />
              <span>1%</span>
              <span className="text-gray-500">
                This month
              </span>
            </div>
          </motion.div>


          {/* Team */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition"
          >
            <div className="flex items-center justify-between mb-5">

              <div>
                <p className="text-gray-400 text-sm">
                  Team Working
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  16
                </h2>
              </div>

              <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                <FaUsers />
              </div>

            </div>

            <div className="text-sm text-purple-400">
              +2% active members
            </div>
          </motion.div>


          {/* Projects */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition"
          >
            <div className="flex items-center justify-between mb-5">

              <div>
                <p className="text-gray-400 text-sm">
                  Active Work
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  10
                </h2>
              </div>

              <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <FaCode />
              </div>

            </div>

            <div className="text-sm text-blue-400">
              Development activities
            </div>
          </motion.div>


          {/* System */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-green-500/50 transition"
          >
            <div className="flex items-center justify-between mb-5">

              <div>
                <p className="text-gray-400 text-sm">
                  System
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  99.9%
                </h2>
              </div>

              <div className="w-11 h-11 rounded-xl bg-green-500/10 text-green-400 flex items-center justify-center">
                <FaServer />
              </div>

            </div>

            <div className="text-sm text-green-400">
              System status
            </div>
          </motion.div>

        </div>


        {/* =========================
            PERFORMANCE
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 mb-8"
        >

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8">

            <div>
              <p className="text-gray-400 text-sm">
                Performance
              </p>

              <h2 className="text-xl sm:text-2xl font-bold">
                Growth Analytics
              </h2>
            </div>

            <div className="text-cyan-400 font-semibold">
              +0.8%
            </div>

          </div>


          {/* Chart */}

          <div className="flex items-end gap-3 sm:gap-5 h-48">

            <div className="flex-1 h-[25%] rounded-t-lg bg-cyan-500/20" />

            <div className="flex-1 h-[38%] rounded-t-lg bg-cyan-500/30" />

            <div className="flex-1 h-[32%] rounded-t-lg bg-cyan-500/40" />

            <div className="flex-1 h-[52%] rounded-t-lg bg-cyan-500/50" />

            <div className="flex-1 h-[48%] rounded-t-lg bg-cyan-500/60" />

            <div className="flex-1 h-[70%] rounded-t-lg bg-gradient-to-t from-cyan-500 to-purple-500" />

            <div className="flex-1 h-[80%] rounded-t-lg bg-gradient-to-t from-cyan-500 to-purple-500" />

          </div>

        </motion.div>


        {/* =========================
            LOWER CARDS
        ========================== */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {/* AI Assistant */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10"
          >

            <div className="flex items-center gap-3 mb-5">

              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                <FaRobot />
              </div>

              <div>
                <h3 className="font-semibold">
                  AI Assistant
                </h3>

                <p className="text-xs text-gray-500">
                  Automation
                </p>
              </div>

            </div>

            <h2 className="text-3xl font-bold">
              10
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Tasks automated
            </p>

          </motion.div>


          {/* Team Members */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10"
          >

            <div className="flex items-center gap-3 mb-5">

              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                <FaUsers />
              </div>

              <div>
                <h3 className="font-semibold">
                  Team Members
                </h3>

                <p className="text-xs text-gray-500">
                  Current team
                </p>
              </div>

            </div>

            <h2 className="text-3xl font-bold">
              16
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Active members
            </p>

          </motion.div>


          {/* Website */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10"
          >

            <div className="flex items-center gap-3 mb-5">

              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <FaGlobe />
              </div>

              <div>
                <h3 className="font-semibold">
                  Website
                </h3>

                <p className="text-xs text-gray-500">
                  Platform status
                </p>
              </div>

            </div>

            <h2 className="text-3xl font-bold text-green-400">
              Online
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Website operational
            </p>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default AdminDashboard;