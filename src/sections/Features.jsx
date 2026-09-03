import { motion } from "framer-motion";
import {
  FaBolt,
  FaRobot,
  FaMobileAlt,
  FaShieldAlt,
  FaCloud,
  FaPalette,
  FaSyncAlt,
  FaRocket,
} from "react-icons/fa";

function Features() {
  const features = [
    {
      icon: <FaBolt />,
      title: "Fast & Scalable",
      description:
        "High-performance digital products built to handle growth without compromising the user experience.",
      size: "large",
    },
    {
      icon: <FaRobot />,
      title: "AI-Powered",
      description:
        "Smart AI and GenAI capabilities that automate workflows and create better digital experiences.",
      size: "small",
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile First",
      description:
        "Every experience is designed to work beautifully across phones, tablets, and desktops.",
      size: "small",
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure by Design",
      description:
        "Security and reliability are considered from the beginning of every digital product.",
      size: "medium",
    },
    {
      icon: <FaCloud />,
      title: "Cloud Ready",
      description:
        "Applications designed with modern deployment and cloud environments in mind.",
      size: "medium",
    },
    {
      icon: <FaPalette />,
      title: "Modern UI/UX",
      description:
        "Clean interfaces focused on usability, accessibility, and memorable user experiences.",
      size: "medium",
    },
    {
      icon: <FaSyncAlt />,
      title: "Continuous Improvement",
      description:
        "Digital products can evolve as your business, customers, and requirements grow.",
      size: "medium",
    },
    {
      icon: <FaRocket />,
      title: "Built for Growth",
      description:
        "Technology choices focused on creating a strong foundation for long-term business growth.",
      size: "large",
    },
  ];

  return (
    <section
      id="features"
      className="relative py-24 sm:py-28 px-5 sm:px-6 overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 blur-[130px] pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* =========================
            HEADER
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-4">
            Why Choose Us
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Built With
            <span className="block bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Modern Technology
            </span>
          </h2>

          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            We combine modern development practices, thoughtful design, and
            emerging technologies to create digital products that are ready
            for the future.
          </p>
        </motion.div>

        {/* =========================
            BENTO GRID
        ========================== */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

          {features.map((feature, index) => {
            const isLarge = feature.size === "large";

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.06,
                }}
                whileHover={{ y: -6 }}
                className={`
                  group
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/[0.04]
                  backdrop-blur-xl
                  p-6
                  sm:p-7
                  min-h-[220px]
                  transition-all
                  duration-300
                  hover:border-cyan-400/30
                  hover:bg-white/[0.07]
                  ${
                    isLarge
                      ? "md:col-span-2 xl:col-span-2"
                      : "xl:col-span-1"
                  }
                `}
              >
                {/* Background Gradient */}

                <div
                  className="
                    absolute
                    -right-20
                    -bottom-20
                    w-48
                    h-48
                    rounded-full
                    bg-cyan-500/10
                    blur-3xl
                    opacity-0
                    group-hover:opacity-100
                    transition-opacity
                    duration-500
                  "
                />

                <div className="relative z-10 h-full flex flex-col">

                  {/* Icon */}

                  <div
                    className="
                      w-14
                      h-14
                      rounded-2xl
                      flex
                      items-center
                      justify-center
                      text-2xl
                      text-cyan-400
                      bg-cyan-400/10
                      border
                      border-cyan-400/20
                      mb-6
                      group-hover:scale-110
                      transition-transform
                      duration-300
                    "
                  >
                    {feature.icon}
                  </div>

                  {/* Title */}

                  <h3 className="text-xl sm:text-2xl font-bold mb-3">
                    {feature.title}
                  </h3>

                  {/* Description */}

                  <p className="text-gray-400 leading-relaxed max-w-xl">
                    {feature.description}
                  </p>

                  {/* Decorative Line */}

                  <div
                    className="
                      mt-auto
                      pt-6
                    "
                  >
                    <div className="w-12 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 group-hover:w-20 transition-all duration-300" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* =========================
            BOTTOM MESSAGE
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 text-center"
        >
          <p className="text-gray-500 text-sm sm:text-base">
            Modern technology. Thoughtful design.{" "}
            <span className="text-cyan-400">
              Meaningful digital experiences.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Features;