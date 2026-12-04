import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaUsers,
  FaCodeBranch,
  FaLightbulb,
  FaRocket,
  FaCheck,
} from "react-icons/fa";

const activities = [
  {
    icon: FaLightbulb,
    title: "Explore Ideas",
    description: "Turn curiosity into practical ideas.",
    color: "text-amber-400",
    bgHover: "group-hover:bg-amber-400/10",
  },
  {
    icon: FaCodeBranch,
    title: "Build Together",
    description: "Collaborate and develop real projects.",
    color: "text-cyan-400",
    bgHover: "group-hover:bg-cyan-400/10",
  },
  {
    icon: FaRocket,
    title: "Grow Together",
    description: "Learn through experience and teamwork.",
    color: "text-blue-400",
    bgHover: "group-hover:bg-blue-400/10",
  },
];

const highlights = [
  "Project-based teamwork",
  "Continuous learning",
  "Practical development",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-screen bg-[#050A1B] text-white flex items-center px-5 sm:px-8 pt-28 pb-20 overflow-hidden"
    >
      {/* Subtle ambient background glows matching Team section */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 -left-24 w-96 h-96 bg-cyan-500/[0.07] blur-[140px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 -right-24 w-96 h-96 bg-blue-600/[0.07] blur-[140px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        {/* LEFT CONTENT */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          {/* Team identity badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/15 bg-white/[0.02] mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>

            <span className="text-xs sm:text-sm tracking-wider uppercase text-gray-300 font-medium">
              Engineering Student Technology Team
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            id="hero-heading"
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.12] tracking-tight mb-7"
          >
            We Learn.
            <span className="block text-cyan-400">We Build.</span>
            <span className="block">We Grow Together.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-9"
          >
            We are a team of Kongunadu College of Engineering & Technology students driven by curiosity,
            creativity and technology. We collaborate on real-world projects,
            explore emerging technologies and grow our technical skills
            together.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <motion.a
              href="#projects"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A1B]"
            >
              Explore Our Projects
              <FaArrowRight
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </motion.a>

            <motion.a
              href="#team"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg border border-white/20 text-white hover:bg-white/10 hover:border-white/30 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A1B]"
            >
              <FaUsers aria-hidden="true" />
              Meet Our Team
            </motion.a>
          </motion.div>

          {/* Supporting highlights */}
          <motion.ul
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-sm text-gray-400"
          >
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <FaCheck
                  aria-hidden="true"
                  className="text-cyan-400 text-xs shrink-0"
                />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-xl mx-auto"
        >
          <div className="rounded-2xl border border-white/10 bg-[#0D1428] p-6 sm:p-8 shadow-2xl shadow-black/40">
            {/* Panel header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-7">
              <span className="text-sm font-semibold tracking-wide text-white">
                GENZTECH STUDIOS
              </span>

              <span className="text-xs text-gray-500 uppercase tracking-wider">
                Our Approach
              </span>
            </div>

            {/* Panel introduction */}
            <div className="mb-8">
              <span className="text-cyan-400 text-xs uppercase tracking-[0.18em] font-semibold">
                Our Philosophy
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold mt-3">
                From Ideas to{" "}
                <span className="text-cyan-400">Innovation.</span>
              </h2>

              <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                Every project is an opportunity to learn something new, share
                knowledge and build something meaningful.
              </p>
            </div>

            {/* Activities */}
            <div className="space-y-3">
              {activities.map((activity, index) => {
                const Icon = activity.icon;

                return (
                  <motion.div
                    key={activity.title}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.35 + index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ x: 4 }}
                    className="group flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.01] hover:bg-white/[0.03] hover:border-cyan-400/40 transition-colors duration-200"
                  >
                    <div
                      className={`w-11 h-11 shrink-0 rounded-lg bg-white/5 ${activity.bgHover} ${activity.color} flex items-center justify-center text-lg transition-colors duration-200`}
                    >
                      <Icon aria-hidden="true" />
                    </div>

                    <div>
                      <h3 className="text-white font-semibold group-hover:text-cyan-50 transition-colors">
                        {activity.title}
                      </h3>

                      <p className="text-gray-400 text-sm mt-1">
                        {activity.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Panel footer */}
            <div className="mt-7 pt-5 border-t border-white/10 flex items-center gap-3">
              <div className="w-10 h-10 shrink-0 rounded-full bg-cyan-400/10 text-cyan-400 flex items-center justify-center">
                <FaUsers aria-hidden="true" />
              </div>

              <div>
                <p className="text-white text-sm font-semibold">
                  One Team. Shared Growth.
                </p>

                <p className="text-gray-500 text-xs mt-1">
                  We Learn. We Build. We Grow Together.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;