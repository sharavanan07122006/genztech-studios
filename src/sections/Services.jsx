import { motion } from "framer-motion";
import {
  FaGlobe,
  FaMobileAlt,
  FaRobot,
  FaServer,
  FaCloud,
  FaPalette,
  FaArrowRight,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaGlobe />,
      title: "Web Development",
      description:
        "Modern, responsive websites and web applications designed to help businesses build a strong digital presence.",
      tags: ["React", "Next.js", "Tailwind CSS"],
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile App Development",
      description:
        "Cross-platform mobile applications with smooth experiences, scalable architecture, and modern interfaces.",
      tags: ["React Native", "Expo", "Android"],
    },
    {
      icon: <FaRobot />,
      title: "AI & GenAI Solutions",
      description:
        "Intelligent applications powered by AI to automate tasks, improve customer experiences, and unlock new possibilities.",
      tags: ["AI", "GenAI", "Automation"],
    },
    {
      icon: <FaServer />,
      title: "Backend & APIs",
      description:
        "Secure and scalable backend systems that power websites, mobile applications, and digital products.",
      tags: ["Java", "Spring Boot", "REST APIs"],
    },
    {
      icon: <FaCloud />,
      title: "Cloud & Deployment",
      description:
        "Reliable deployment solutions that help applications stay fast, accessible, and ready to scale.",
      tags: ["Cloud", "Docker", "DevOps"],
    },
    {
      icon: <FaPalette />,
      title: "UI/UX & Digital Products",
      description:
        "Clean and engaging interfaces designed around usability, visual quality, and real user needs.",
      tags: ["UI/UX", "Figma", "Design"],
    },
  ];

  return (
    <section
      id="services"
      className="relative py-24 sm:py-28 px-5 sm:px-6 overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute top-20 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] pointer-events-none" />

      <div className="absolute bottom-20 right-0 w-72 h-72 bg-purple-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* =========================
            SECTION HEADER
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-4">
            What We Do
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Technology That Moves
            <span className="block bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Your Business Forward
            </span>
          </h2>

          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            From powerful websites to intelligent applications, GenZTech
            Studios helps startups and businesses turn ideas into modern
            digital products.
          </p>
        </motion.div>

        {/* =========================
            SERVICES GRID
        ========================== */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              whileHover={{ y: -8 }}
              className="
                group
                relative
                p-6
                sm:p-8
                rounded-3xl
                bg-white/[0.04]
                border
                border-white/10
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-cyan-400/40
                hover:bg-white/[0.07]
                hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)]
              "
            >
              {/* Glow */}

              <div
                className="
                  absolute
                  inset-0
                  rounded-3xl
                  bg-gradient-to-br
                  from-cyan-500/10
                  to-purple-500/10
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity
                  duration-300
                  pointer-events-none
                "
              />

              <div className="relative z-10">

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
                    group-hover:bg-cyan-400/15
                    transition-all
                    duration-300
                  "
                >
                  {service.icon}
                </div>

                {/* Title */}

                <h3 className="text-xl sm:text-2xl font-bold mb-4">
                  {service.title}
                </h3>

                {/* Description */}

                <p className="text-gray-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Technology Tags */}

                <div className="flex flex-wrap gap-2 mb-7">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="
                        text-xs
                        sm:text-sm
                        px-3
                        py-1.5
                        rounded-full
                        bg-white/5
                        border
                        border-white/10
                        text-gray-300
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Learn More */}

                <button
                  className="
                    flex
                    items-center
                    gap-2
                    text-cyan-400
                    font-medium
                    group/btn
                    hover:text-cyan-300
                    transition
                  "
                >
                  Learn More

                  <FaArrowRight
                    className="
                      text-sm
                      group-hover/btn:translate-x-1
                      transition-transform
                    "
                  />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* =========================
            BOTTOM CTA
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="
            mt-16
            rounded-3xl
            border
            border-white/10
            bg-gradient-to-r
            from-cyan-500/10
            to-purple-500/10
            p-8
            sm:p-10
            text-center
          "
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-3">
            Have an idea in mind?
          </h3>

          <p className="text-gray-400 mb-6 max-w-xl mx-auto">
            Let's turn your idea into a powerful digital product.
          </p>

          <a
            href="#contact"
            className="
              inline-flex
              items-center
              gap-2
              px-7
              py-3.5
              rounded-full
              bg-gradient-to-r
              from-cyan-500
              to-purple-600
              font-semibold
              hover:scale-105
              transition-transform
              duration-300
            "
          >
            Let's Talk

            <FaArrowRight className="text-sm" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Services;