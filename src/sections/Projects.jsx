import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaTimes,
  FaUsers,
  FaLayerGroup,
  FaCheckCircle,
} from "react-icons/fa";
import { projectsData } from "../data/projectsData";
import { teamMembers } from "../data/teamData";

const categories = ["All", "Web", "Full Stack", "Mobile", "AI / ML"];

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  const getMemberDetails = (memberId) =>
    teamMembers.find((member) => member.id === memberId);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-24 sm:py-28 px-5 sm:px-6 bg-slate-950 text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/40 bg-cyan-500/10 text-cyan-400 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-5">
            <FaLayerGroup aria-hidden="true" />
            Our Projects
          </span>

          <h2
            id="projects-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5"
          >
            Built Together.{" "}
            <span className="text-cyan-400">Engineered for Impact.</span>
          </h2>

          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            Explore the projects our team collaborates on—including the tech
            stacks used and every member&apos;s individual engineering
            contribution.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-14"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "bg-white/[0.04] text-gray-300 border border-white/10 hover:border-cyan-400/40 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex flex-col rounded-2xl bg-[#0D1428] border border-white/10 overflow-hidden hover:border-cyan-400/40 transition-colors duration-200"
              >
                {/* Thumbnail */}
                <div className="relative h-48 bg-slate-900 border-b border-white/10 flex items-center justify-center overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-contain p-6"
                  />

                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-md bg-slate-950/90 border border-white/10 text-xs font-medium text-cyan-400">
                      {project.category}
                    </span>
                    {project.isSample && (
                      <span className="px-2.5 py-1 rounded-md bg-amber-500/20 border border-amber-400/30 text-xs font-medium text-amber-300">
                        Sample Template
                      </span>
                    )}
                  </div>

                  <span className="absolute top-3 right-3 px-3 py-1 rounded-md bg-slate-950/90 border border-white/10 text-xs text-gray-300">
                    {project.status}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-white mb-3 leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-grow">
                    {project.summary}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs rounded-md bg-white/[0.04] border border-white/10 text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Contributors Preview */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                    <div className="flex items-center -space-x-2">
                      {project.contributors.map((contributor) => {
                        const member = getMemberDetails(contributor.memberId);
                        if (!member) return null;

                        return (
                          <img
                            key={member.id}
                            src={member.image}
                            alt={member.name}
                            title={`${member.name} — ${contributor.responsibility}`}
                            className="w-8 h-8 rounded-full object-cover object-top ring-2 ring-[#0D1428]"
                          />
                        );
                      })}
                      <span className="pl-4 text-xs text-gray-400">
                        {project.contributors.length} Contributors
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center rounded-2xl border border-dashed border-white/15 text-gray-400">
            No projects listed in the <strong className="text-white">{selectedCategory}</strong> category yet.
          </div>
        )}
      </div>

      {/* Project Details & Member Contributions Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D1428] border border-white/15 p-6 sm:p-8 shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-red-500 transition-colors"
              >
                <FaTimes />
              </button>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-4 pr-10">
                <span className="px-3 py-1 rounded-md bg-cyan-500/15 text-cyan-400 text-xs font-semibold">
                  {activeProject.category}
                </span>
                <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 text-xs">
                  Status: {activeProject.status}
                </span>
                {activeProject.isSample && (
                  <span className="px-3 py-1 rounded-md bg-amber-500/20 text-amber-300 text-xs font-medium">
                    Sample Data
                  </span>
                )}
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                {activeProject.title}
              </h3>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                {activeProject.description}
              </p>

              {/* Technologies */}
              <div className="mb-7">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 text-xs rounded-lg bg-white/5 border border-white/10 text-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Member Contributions */}
              <div className="mb-7">
                <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cyan-400 mb-4">
                  <FaUsers aria-hidden="true" />
                  Team Members &amp; Individual Contributions
                </h4>

                <div className="space-y-3">
                  {activeProject.contributors.map((item) => {
                    const member = getMemberDetails(item.memberId);
                    if (!member) return null;

                    return (
                      <div
                        key={member.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-950/70 border border-white/10"
                      >
                        <div className="flex items-start gap-3.5">
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-11 h-11 rounded-full object-cover object-top shrink-0 border border-white/15"
                          />
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-semibold text-white text-sm">
                                {member.name}
                              </p>
                              <span className="text-xs text-cyan-400">
                                • {member.role}
                              </span>
                            </div>
                            <p className="text-gray-300 text-sm mt-1 flex items-start gap-2">
                              <FaCheckCircle
                                aria-hidden="true"
                                className="text-cyan-400 text-xs mt-1 shrink-0"
                              />
                              <span>{item.responsibility}</span>
                            </p>
                          </div>
                        </div>

                        {item.techUsed && item.techUsed.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 sm:justify-end shrink-0">
                            {item.techUsed.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 text-xs rounded-md bg-white/5 text-gray-300 border border-white/10"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Links */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
                <div className="flex flex-wrap gap-3">
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-sm font-medium text-white transition-colors"
                    >
                      <FaGithub aria-hidden="true" />
                      GitHub Repository
                    </a>
                  )}

                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-medium text-white transition-colors"
                    >
                      <FaExternalLinkAlt aria-hidden="true" />
                      Live Demo
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="px-5 py-2.5 rounded-lg border border-white/15 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;