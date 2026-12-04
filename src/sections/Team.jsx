import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCode,
  FaMobileAlt,
  FaServer,
  FaDatabase,
  FaPaintBrush,
  FaFilm,
  FaTimes,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaArrowRight,
  FaUsers,
} from "react-icons/fa";
import { teamMembers } from "../data/teamData";

const categoryIcons = {
  code: <FaCode />,
  marketing: <FaMobileAlt />,
  devops: <FaServer />,
  database: <FaDatabase />,
  design: <FaPaintBrush />,
  video: <FaFilm />,
};

const getCategoryIcon = (category) => categoryIcons[category] || <FaCode />;

const MemberCard = ({ member, index, onSelectMember }) => (
  <motion.button
    type="button"
    onClick={() => onSelectMember(member)}
    initial={{ opacity: 0, y: 35 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
    whileHover={{ y: -8 }}
    className="group text-left w-full rounded-3xl overflow-hidden
    bg-white/[0.04] border border-white/10
    hover:border-cyan-400/50 transition-all duration-300"
  >
    <div className="relative h-64 sm:h-72 overflow-hidden">
      <img
        src={member.image}
        alt={member.name}
        loading="lazy"
        className="w-full h-full object-cover object-top
        group-hover:scale-105 transition-transform duration-500"
      />

      <div className="absolute inset-0 bg-gradient-to-t
      from-slate-950 via-transparent to-transparent" />

      <div className="absolute bottom-4 left-4 w-11 h-11
      rounded-xl bg-cyan-500/90 flex items-center justify-center
      text-white text-xl">
        {getCategoryIcon(member.category)}
      </div>
    </div>

    <div className="p-5">
      <h3 className="text-xl font-bold text-white mb-2">
        {member.name}
      </h3>

      <p className="text-cyan-400 text-sm mb-4">
        {member.role}
      </p>

      <div className="flex flex-wrap gap-2 mb-5">
        {member.skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="text-xs px-3 py-1.5 rounded-full
            bg-white/5 border border-white/10 text-gray-300"
          >
            {skill}
          </span>
        ))}
        {member.skills.length > 3 && (
          <span className="text-xs px-3 py-1.5 text-cyan-400">
            +{member.skills.length - 3}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 text-sm
      text-cyan-400 group-hover:text-purple-400 transition">
        View Profile <FaArrowRight />
      </div>
    </div>
  </motion.button>
);

const TeamSection = ({ title, subtitle, members, number, onSelectMember }) => (
  <div className="mb-24">
    <div className="flex flex-col sm:flex-row sm:items-end
    justify-between gap-5 mb-10">
      <div>
        <p className="text-cyan-400 text-sm tracking-[0.2em]
        uppercase mb-3">
          {number} / Our People
        </p>

        <h3 className="text-3xl sm:text-4xl font-bold text-white mb-3">
          {title}
        </h3>

        <p className="text-gray-400 max-w-xl">
          {subtitle}
        </p>
      </div>

      <span className="text-sm text-gray-400 border
      border-white/10 rounded-full px-4 py-2 w-fit">
        {members.length} Members
      </span>
    </div>

    {members.length > 0 ? (
      <div className="grid grid-cols-1 sm:grid-cols-2
      lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {members.map((member, index) => (
          <MemberCard
            key={member.id}
            member={member}
            index={index}
            onSelectMember={onSelectMember}
          />
        ))}
      </div>
    ) : (
      <div className="p-10 text-center rounded-3xl
      border border-dashed border-white/15 text-gray-500">
        Team profiles will appear here.
      </div>
    )}
  </div>
);

function Team() {
  const [activeMember, setActiveMember] = useState(null);

  const workingTeam = teamMembers.filter(
    (member) => member.teamType === "working"
  );

  const supportingTeam = teamMembers.filter(
    (member) => member.teamType === "supporting"
  );

  return (
    <section
      id="team"
      className="relative py-24 sm:py-28 px-5 sm:px-6
      bg-slate-950 overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute top-20 left-0 w-80 h-80
      bg-cyan-500/10 blur-[130px] pointer-events-none" />

      <div className="absolute bottom-20 right-0 w-80 h-80
      bg-purple-500/10 blur-[130px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block px-4 py-2 rounded-full
          border border-cyan-500/40 text-cyan-400 text-sm mb-6">
            <FaUsers className="inline mr-2" />
            Meet Our People
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl
          font-bold text-white mb-6">
            One Team.
            <span className="block bg-gradient-to-r
            from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Shared Vision.
            </span>
          </h2>

          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            We are an engineering student technology team driven
            by curiosity, collaboration and a passion for building
            meaningful technology solutions.
          </p>

          <p className="text-gray-300 mt-5 font-medium">
            We Learn. We Build. We Grow Together.
          </p>
        </motion.div>

        {/* Team counts */}
        <div className="grid grid-cols-2 gap-4 max-w-xl mx-auto mb-24">
          <div className="p-6 rounded-2xl bg-white/[0.04]
          border border-white/10 text-center">
            <p className="text-3xl font-bold text-cyan-400">
              {workingTeam.length}
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Working Team
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.04]
          border border-white/10 text-center">
            <p className="text-3xl font-bold text-purple-400">
              {supportingTeam.length}
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Supporting Team
            </p>
          </div>
        </div>

        {/* Working Team */}
        <TeamSection
          number="01"
          title="Working Team"
          subtitle="The members actively involved in project development, technical implementation and execution."
          members={workingTeam}
          onSelectMember={setActiveMember}
        />

        {/* Supporting Team */}
        <TeamSection
          number="02"
          title="Supporting Team"
          subtitle="The members contributing through testing, research, documentation, creative work and project support."
          members={supportingTeam}
          onSelectMember={setActiveMember}
        />
      </div>

      {/* Profile Modal */}
      <AnimatePresence>
        {activeMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMember(null)}
            className="fixed inset-0 z-[100] bg-black/80
            backdrop-blur-md flex items-center justify-center
            p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh]
              overflow-y-auto rounded-3xl bg-slate-900
              border border-white/10 shadow-2xl"
            >
              <button
                onClick={() => setActiveMember(null)}
                className="absolute top-5 right-5 z-20 w-10 h-10
                rounded-full bg-black/60 text-white
                flex items-center justify-center
                hover:bg-red-500 transition"
                aria-label="Close profile"
              >
                <FaTimes />
              </button>

              <div className="grid md:grid-cols-2">
                {/* Profile image */}
                <div className="h-80 md:h-full min-h-[400px]">
                  <img
                    src={activeMember.image}
                    alt={activeMember.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Profile details */}
                <div className="p-7 sm:p-9 flex flex-col justify-center">
                  <div className="w-14 h-14 rounded-2xl
                  bg-gradient-to-r from-cyan-500 to-purple-600
                  flex items-center justify-center text-white text-2xl mb-6">
                    {getCategoryIcon(activeMember.category)}
                  </div>

                  <p className="text-cyan-400 text-sm mb-3">
                    {activeMember.role}
                  </p>

                  <h3 className="text-3xl font-bold text-white mb-5">
                    {activeMember.name}
                  </h3>

                  <p className="text-gray-400 leading-relaxed mb-7">
                    {activeMember.bio}
                  </p>

                  <h4 className="text-white font-semibold mb-4">
                    Skills & Technologies
                  </h4>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {activeMember.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-2 text-xs rounded-full
                        bg-white/5 border border-white/10 text-gray-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <h4 className="text-white font-semibold mb-4">
                    Connect
                  </h4>

                  <div className="flex flex-wrap gap-3">
                    {activeMember.linkedin && (
                      <a
                        href={activeMember.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="w-11 h-11 rounded-xl bg-white/5
                        border border-white/10 flex items-center
                        justify-center text-xl text-gray-300
                        hover:bg-blue-600 hover:text-white transition"
                      >
                        <FaLinkedin />
                      </a>
                    )}

                    {activeMember.github && (
                      <a
                        href={activeMember.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="w-11 h-11 rounded-xl bg-white/5
                        border border-white/10 flex items-center
                        justify-center text-xl text-gray-300
                        hover:bg-gray-700 hover:text-white transition"
                      >
                        <FaGithub />
                      </a>
                    )}

                    {activeMember.email && (
                      <a
                        href={`mailto:${activeMember.email}`}
                        aria-label="Email"
                        className="w-11 h-11 rounded-xl bg-white/5
                        border border-white/10 flex items-center
                        justify-center text-xl text-gray-300
                        hover:bg-cyan-600 hover:text-white transition"
                      >
                        <FaEnvelope />
                      </a>
                    )}

                    {!activeMember.linkedin &&
                      !activeMember.github &&
                      !activeMember.email && (
                        <p className="text-sm text-gray-500">
                          Social profiles coming soon.
                        </p>
                      )}
                  </div>

                  <button
                    onClick={() => setActiveMember(null)}
                    className="mt-8 w-fit px-6 py-3 rounded-full
                    border border-cyan-500/50 text-cyan-400
                    hover:bg-cyan-500 hover:text-white transition"
                  >
                    Close Profile
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Team;