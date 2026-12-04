import { motion } from "framer-motion";
import {
  FaUsers,
  FaLaptopCode,
  FaProjectDiagram,
  FaLightbulb,
  FaGitAlt,
  FaGraduationCap,
} from "react-icons/fa";

const pillars = [
  {
    icon: FaLaptopCode,
    title: "Hands-On Learning",
    description:
      "We go beyond classroom theory by building full-stack applications, AI models, and cloud deployments from scratch.",
  },
  {
    icon: FaProjectDiagram,
    title: "Project-Based Teamwork",
    description:
      "Every project is divided into clear engineering roles—frontend, backend, data, DevOps, and design—so everyone contributes meaningfully.",
  },
  {
    icon: FaGitAlt,
    title: "Collaborative Workflows",
    description:
      "We practice real-world software engineering habits including Git workflows, code reviews, documentation, and agile iterations.",
  },
  {
    icon: FaLightbulb,
    title: "Practical Problem Solving",
    description:
      "We focus on solving real campus, community, and industry challenges with clean, maintainable, and scalable technology.",
  },
];

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 sm:py-28 px-5 sm:px-6 bg-slate-950 text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Two-Column Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
          {/* Left Column: Story & Identity */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/40 bg-cyan-500/10 text-cyan-400 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-5">
              <FaGraduationCap aria-hidden="true" />
              Who We Are
            </span>

            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6"
            >
              An Engineering Student Team{" "}
              <span className="text-cyan-400">Built on Curiosity &amp; Code.</span>
            </h2>

            <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-5">
              GenZTech Studios is a collaborative engineering student technology
              team based at Kongunadu College of Engineering &amp; Technology,
              Trichy. We bring together student developers, data analysts,
              DevOps enthusiasts, UI/UX designers, and digital creators under
              one roof.
            </p>

            <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
              Rather than working in isolation, we organize into dedicated{" "}
              <strong className="text-white font-semibold">Working</strong> and{" "}
              <strong className="text-white font-semibold">Supporting</strong>{" "}
              teams to design, build, test, and ship real-world software
              projects together.
            </p>
          </motion.div>

          {/* Right Column: Core Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-[#0D1428] border border-white/10 p-7 sm:p-8">
              <div className="flex items-center gap-3 pb-5 mb-6 border-b border-white/10">
                <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center text-lg shrink-0">
                  <FaUsers aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">
                    Our Core Motto
                  </h3>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">
                    Student Engineering Culture
                  </p>
                </div>
              </div>

              <blockquote className="text-xl sm:text-2xl font-bold text-white mb-4 leading-snug">
                “We Learn. We Build. We Grow Together.”
              </blockquote>

              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Every member brings unique strengths—from full-stack engineering
                and AI/ML to cloud automation, UI/UX design, and technical
                storytelling. Together, we turn shared learning into working
                software.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-5 border-t border-white/10 text-center">
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                  <p className="text-xl font-bold text-cyan-400">Learn</p>
                  <p className="text-xs text-gray-400 mt-1">Modern Stacks</p>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                  <p className="text-xl font-bold text-blue-400">Build</p>
                  <p className="text-xs text-gray-400 mt-1">Real Projects</p>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5">
                  <p className="text-xl font-bold text-white">Grow</p>
                  <p className="text-xs text-gray-400 mt-1">As One Team</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Collaboration Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;

            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-2xl bg-[#0D1428] border border-white/10 p-6 hover:border-cyan-400/40 transition-colors duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600/15 border border-blue-500/30 text-cyan-400 flex items-center justify-center text-xl mb-5">
                  <Icon aria-hidden="true" />
                </div>

                <h3 className="text-lg font-bold text-white mb-2.5">
                  {pillar.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;