import { motion } from "framer-motion";
import {
  FaUsers,
  FaRocket,
  FaCode,
  FaShieldAlt,
} from "react-icons/fa";

function TrustImpact() {
  const stats = [
    {
      icon: <FaUsers />,
      number: "02+",
      label: "Clients",
      description: "Businesses we've had the opportunity to work with.",
    },
    {
      icon: <FaRocket />,
      number: "05+",
      label: "Digital Solutions",
      description: "Ideas and solutions developed across different domains.",
    },
    {
      icon: <FaCode />,
      number: "10+",
      label: "Technologies",
      description: "Modern technologies and platforms across our development stack.",
    },
    {
      icon: <FaShieldAlt />,
      number: "100%",
      label: "Client Privacy",
      description: "We respect the confidentiality and privacy of every client.",
    },
  ];

  return (
    <section
      id="trust"
      className="
        relative
        py-24
        sm:py-28
        lg:py-32
        px-5
        sm:px-6
        overflow-hidden
      "
    >
      {/* Background Glow */}

      <div className="absolute top-0 left-1/4 w-72 h-72 bg-cyan-500/10 blur-[120px] pointer-events-none" />

      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* =========================
            HEADER
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-4">
            Our Journey
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Growing With
            <span className="block bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Every Project
            </span>
          </h2>

          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            We are continuously learning, building, and growing together
            while creating meaningful digital solutions for businesses.
          </p>
        </motion.div>

        {/* =========================
            STATS
        ========================== */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              whileHover={{ y: -6 }}
              className="
                group
                relative
                p-6
                sm:p-7
                rounded-3xl
                bg-white/[0.04]
                border
                border-white/10
                backdrop-blur-xl
                hover:border-cyan-400/40
                hover:bg-white/[0.07]
                transition-all
                duration-300
                text-center
              "
            >
              {/* Icon */}

              <div
                className="
                  w-14
                  h-14
                  mx-auto
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  text-xl
                  text-cyan-400
                  bg-cyan-400/10
                  border
                  border-cyan-400/20
                  mb-5
                  group-hover:scale-110
                  transition-transform
                  duration-300
                "
              >
                {stat.icon}
              </div>

              {/* Number */}

              <h3
                className="
                  text-4xl
                  sm:text-5xl
                  font-bold
                  bg-gradient-to-r
                  from-cyan-400
                  to-purple-500
                  bg-clip-text
                  text-transparent
                  mb-2
                "
              >
                {stat.number}
              </h3>

              {/* Label */}

              <h4 className="text-lg font-semibold mb-3">
                {stat.label}
              </h4>

              {/* Description */}

              <p className="text-gray-500 text-sm leading-relaxed">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* =========================
            PRIVACY MESSAGE
        ========================== */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="
            mt-12
            text-center
            px-4
          "
        >
          <p className="text-gray-500 text-sm sm:text-base">
            🔒 Client privacy comes first.{" "}
            <span className="text-gray-300">
              We respect the confidentiality of every business we work with.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default TrustImpact;