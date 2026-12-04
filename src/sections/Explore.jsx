import { motion } from "framer-motion";
import {
  FaReact,
  FaMobileAlt,
  FaServer,
  FaRobot,
  FaChartBar,
  FaCloud,
  FaPaintBrush,
  FaDatabase,
} from "react-icons/fa";

const domains = [
  {
    icon: FaReact,
    title: "Full Stack & Web Development",
    description:
      "Building responsive, component-driven web applications with modern frontend frameworks and clean architectures.",
    technologies: ["React", "Vite", "Tailwind CSS", "JavaScript", "HTML / CSS"],
  },
  {
    icon: FaMobileAlt,
    title: "Mobile Development",
    description:
      "Creating cross-platform mobile apps focused on smooth navigation, offline reliability, and intuitive mobile UX.",
    technologies: ["React Native", "Expo", "Android", "Mobile UI"],
  },
  {
    icon: FaServer,
    title: "Backend Engineering & APIs",
    description:
      "Designing structured RESTful APIs, authentication flows, and server-side business logic for real-world apps.",
    technologies: ["Java", "Spring Boot", "REST APIs", "Servlets"],
  },
  {
    icon: FaRobot,
    title: "AI & Intelligent Systems",
    description:
      "Exploring machine learning algorithms, predictive models, and Generative AI integrations to solve practical problems.",
    technologies: ["Python", "Machine Learning", "Generative AI", "AI APIs"],
  },
  {
    icon: FaChartBar,
    title: "Data Analytics & Science",
    description:
      "Cleaning, analyzing, and visualizing datasets to uncover actionable patterns and build data-driven insights.",
    technologies: ["Python", "Data Analysis", "Visualization", "ML Models"],
  },
  {
    icon: FaDatabase,
    title: "Databases & Storage",
    description:
      "Modeling relational and document databases for reliable data integrity, querying, and application scalability.",
    technologies: ["PostgreSQL", "MySQL", "SQL", "Firebase"],
  },
  {
    icon: FaCloud,
    title: "DevOps & Cloud Deployment",
    description:
      "Automating builds, managing version control workflows, and deploying web services reliably to cloud platforms.",
    technologies: ["Git & GitHub", "Cloud Hosting", "CI/CD", "Linux"],
  },
  {
    icon: FaPaintBrush,
    title: "UI/UX Design & Prototyping",
    description:
      "Crafting wireframes, design systems, and user-centered interfaces before writing production code.",
    technologies: ["Figma", "Canva", "Wireframing", "Design Systems"],
  },
];

function Explore() {
  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="py-24 sm:py-28 px-5 sm:px-6 bg-[#050A1B] text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-cyan-500/40 bg-cyan-500/10 text-cyan-400 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-5">
            What We Explore
          </span>

          <h2
            id="explore-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5"
          >
            Technologies &amp;{" "}
            <span className="text-cyan-400">Engineering Domains</span>
          </h2>

          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            As an engineering student team, we actively explore, practice, and
            combine multiple technical domains to build complete end-to-end
            solutions.
          </p>
        </motion.div>

        {/* Domains Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {domains.map((domain, index) => {
            const Icon = domain.icon;

            return (
              <motion.div
                key={domain.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.07 }}
                className="group flex flex-col rounded-2xl bg-[#0D1428] border border-white/10 p-6 hover:border-cyan-400/40 transition-colors duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600/15 border border-blue-500/30 text-cyan-400 flex items-center justify-center text-xl mb-5 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
                  <Icon aria-hidden="true" />
                </div>

                <h3 className="text-lg font-bold text-white mb-2.5">
                  {domain.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-grow">
                  {domain.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                  {domain.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium rounded-md bg-white/[0.04] border border-white/10 text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Explore;