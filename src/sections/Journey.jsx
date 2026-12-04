import { motion } from "framer-motion";
import {
  FaUsers,
  FaCode,
  FaLaptopCode,
  FaTrophy,
  FaBookOpen,
  FaProjectDiagram,
} from "react-icons/fa";
import { teamMembers } from "../data/teamData";

const activities = [
  {
    icon: FaLaptopCode,
    tag: "Collaborative Builds",
    title: "Team-Based Software Development",
    description:
      "Members pair across frontend, backend, data analytics, DevOps, and UI/UX to turn classroom concepts into working applications.",
  },
  {
    icon: FaBookOpen,
    tag: "Peer Learning",
    title: "Technical Workshops & Knowledge Sharing",
    description:
      "Regular peer-led sessions covering Git workflows, full-stack frameworks, machine learning fundamentals, and cloud deployment.",
  },
  {
    icon: FaTrophy,
    tag: "Competitions & Sprints",
    title: "Hackathons & Project Showcases",
    description:
      "Participating in technical hackathons, symposiums, and rapid prototyping sprints to test ideas under real-world constraints.",
  },
  {
    icon: FaProjectDiagram,
    tag: "Structured Execution",
    title: "Working & Supporting Team Model",
    description:
      "Organizing project execution into dedicated Working and Supporting teams so every student gains real engineering ownership.",
  },
];

function Journey() {
  const workingCount = teamMembers.filter((m) => m.teamType === "working").length;
  const supportingCount = teamMembers.filter((m) => m.teamType === "supporting").length;

  const highlights = [
    {
      icon: FaUsers,
      value: `${teamMembers.length}`,
      label: "Student Members",
      detail: `${workingCount} Working & ${supportingCount} Supporting members`,
    },
    {
      icon: FaCode,
      value: "08",
      label: "Tech Domains",
      detail: "Full Stack, Mobile, AI/ML, Data, DevOps & UI/UX",
    },
    {
      icon: FaProjectDiagram,
      value: "02",
      label: "Team Tracks",
      detail: "Structured Working & Supporting execution model",
    },
    {
      icon: FaLaptopCode,
      value: "100%",
      label: "Hands-On Focus",
      detail: "Learning by building practical software together",
    },
  ];

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="py-24 sm:py-28 px-5 sm:px-6 bg-[#050A1B] text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-cyan-500/40 bg-cyan-500/10 text-cyan-400 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-5">
            Our Journey &amp; Activities
          </span>

          <h2
            id="journey-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5"
          >
            Growing Through{" "}
            <span className="text-cyan-400">Shared Practice.</span>
          </h2>

          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            Our progress is measured by the skills we master, the projects we
            ship together, and how we help each other grow as engineers.
          </p>
        </motion.div>

        {/* Key Snapshot Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="rounded-2xl bg-[#0D1428] border border-white/10 p-6 text-center"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center text-xl mb-4">
                  <Icon aria-hidden="true" />
                </div>

                <p className="text-3xl sm:text-4xl font-bold text-white mb-1">
                  {item.value}
                </p>

                <h3 className="text-base font-semibold text-gray-200 mb-1.5">
                  {item.label}
                </h3>

                <p className="text-xs text-gray-400 leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Collaborative Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <motion.div
                key={activity.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex items-start gap-5 rounded-2xl bg-[#0D1428] border border-white/10 p-6 sm:p-7 hover:border-cyan-400/40 transition-colors duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600/15 border border-blue-500/30 text-cyan-400 flex items-center justify-center text-xl shrink-0">
                  <Icon aria-hidden="true" />
                </div>

                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    {activity.tag}
                  </span>

                  <h3 className="text-xl font-bold text-white mt-1 mb-2.5">
                    {activity.title}
                  </h3>

                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                    {activity.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Journey;