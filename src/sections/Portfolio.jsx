import { motion } from "framer-motion";
import {
  FaReact,
  FaJava,
  FaDatabase,
  FaCloud,
  FaRobot,
  FaMobileAlt,
} from "react-icons/fa";

const expertise = [
  {
    icon: <FaReact />,
    title: "Web Platforms",
    description:
      "Modern web experiences and scalable applications built for startups, businesses, and digital products.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "JavaScript",
      "Next.js",
    ],
  },

  {
    icon: <FaMobileAlt />,
    title: "Mobile Platforms",
    description:
      "Cross-platform mobile experiences designed to deliver smooth and consistent performance across devices.",
    technologies: [
      "React Native",
      "Expo",
      "Android",
      "iOS",
    ],
  },

  {
    icon: <FaJava />,
    title: "Backend & APIs",
    description:
      "Reliable backend architecture and APIs that provide the foundation for modern digital applications.",
    technologies: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "Node.js",
    ],
  },

  {
    icon: <FaRobot />,
    title: "AI & Intelligent Systems",
    description:
      "AI-powered experiences, intelligent assistants, automation, and emerging GenAI solutions.",
    technologies: [
      "Generative AI",
      "AI APIs",
      "AI Assistants",
      "Automation",
    ],
  },

  {
    icon: <FaDatabase />,
    title: "Data & Storage",
    description:
      "Structured and scalable data solutions designed to support reliable application development.",
    technologies: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
    ],
  },

  {
    icon: <FaCloud />,
    title: "Cloud & DevOps",
    description:
      "Modern development and deployment platforms for hosting, collaboration, and scalable applications.",
    technologies: [
      "Vercel",
      "Render",
      "AWS",
      "GitHub",
    ],
  },
];

function Portfolio() {
  return (
    <section
      id="portfolio"
      className="
        relative
        py-24
        sm:py-28
        lg:py-32
        px-5
        sm:px-6
        bg-slate-900
        overflow-hidden
      "
    >
      {/* =========================
          BACKGROUND GLOW
      ========================== */}

      <div className="absolute right-0 top-0 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/10 blur-[120px] pointer-events-none" />

      <div className="absolute left-0 bottom-0 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/10 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* =========================
            HEADING
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          {/* Label */}

          <span
            className="
              inline-block
              px-4
              py-2
              rounded-full
              border
              border-cyan-500/50
              text-cyan-400
              text-sm
              mb-6
            "
          >
            Our Expertise
          </span>

          {/* Heading */}

          <h2
            className="
              text-4xl
              sm:text-5xl
              lg:text-6xl
              font-bold
              leading-tight
              mb-6
            "
          >
            Domains &
            <span
              className="
                bg-gradient-to-r
                from-cyan-400
                to-purple-500
                bg-clip-text
                text-transparent
              "
            >
              {" "}Platforms
            </span>
          </h2>

          {/* Description */}

          <p
            className="
              text-gray-400
              text-base
              sm:text-lg
              leading-relaxed
            "
          >
            We work across modern technology domains to design, develop,
            and deliver digital products that solve real-world problems.
          </p>
        </motion.div>

        {/* =========================
            EXPERTISE GRID
        ========================== */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-6
            lg:gap-8
          "
        >
          {expertise.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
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
                overflow-hidden
                transition-all
                duration-300
                hover:border-cyan-400/40
                hover:bg-white/[0.07]
              "
            >
              {/* Hover Glow */}

              <div
                className="
                  absolute
                  -right-20
                  -top-20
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

              <div className="relative z-10">

                {/* =========================
                    ICON
                ========================== */}

                <div
                  className="
                    w-16
                    h-16
                    rounded-2xl
                    bg-gradient-to-r
                    from-cyan-500
                    to-purple-600
                    flex
                    items-center
                    justify-center
                    text-2xl
                    text-white
                    mb-7
                    group-hover:scale-110
                    transition-transform
                    duration-300
                  "
                >
                  {item.icon}
                </div>

                {/* =========================
                    TITLE
                ========================== */}

                <h3
                  className="
                    text-xl
                    sm:text-2xl
                    font-bold
                    mb-4
                  "
                >
                  {item.title}
                </h3>

                {/* =========================
                    DESCRIPTION
                ========================== */}

                <p
                  className="
                    text-gray-400
                    leading-relaxed
                    mb-6
                  "
                >
                  {item.description}
                </p>

                {/* =========================
                    TECHNOLOGY TAGS
                ========================== */}

                <div className="flex flex-wrap gap-2">
                  {item.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="
                        px-3
                        py-1.5
                        text-xs
                        sm:text-sm
                        rounded-full
                        bg-slate-800
                        border
                        border-white/10
                        text-gray-300
                        hover:border-cyan-400/40
                        hover:text-cyan-300
                        transition
                      "
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* =========================
            BOTTOM STATEMENT
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="
            mt-14
            sm:mt-16
            text-center
          "
        >
          <p className="text-gray-500 text-sm sm:text-base">
            From idea to deployment —{" "}
            <span className="text-cyan-400">
              we build with modern technology.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Portfolio;