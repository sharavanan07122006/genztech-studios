import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaChevronLeft,
  FaChevronRight,
  FaCode,
  FaMobileAlt,
  FaServer,
  FaDatabase,
  FaPaintBrush,
  FaFilm
} from "react-icons/fa";

const teamMembers = [
  {
    name: "Sharavanan",
    role: "Founder & Full-Stack Developer",
    image: "/team/sharavanan.jpeg",

    bio: "Passionate about building modern digital products, full-stack applications and AI-powered solutions. Focused on creating practical technology solutions for startups and businesses.",

    skills: [
      "React",
      "Java",
      "Spring Boot",
      "React Native",
      "AI / GenAI",
      "Postgresql",
    ],

    icon: <FaCode />,
  },

  {
    name: "Thilip",
    role: "Co-Founder & Digital Marketer",
    image: "/team/thilip.jpeg",

    bio: "Digital marketer who combines data-backed strategies with creative storytelling to turn your online traffic into measurable business revenue and important to the growth of GenZTech Solution.",

    skills: [
      "Gen AI",
      "SEO",
      "Content Marketing",
    ],

    icon: <FaMobileAlt />,
  },
{
    name: "Kowshick",
    role: "Digital Marketer",
    image: "/team/cow.png",

    bio: "Digital marketer who combines data-backed strategies with creative storytelling to turn your online traffic into measurable business revenue.",

    skills: [
      "Marketing Automation",
      "SEO",
      "Content Marketing",
    ],

    icon: <FaMobileAlt />,
  },
{
    name: "Ramana",
    role: "Digital Marketer",
    image: "/team/ramana1.png",

    bio: "Digital marketer who combines data-backed strategies with creative storytelling to turn your online traffic into measurable business revenue.",

    skills: [
      "Client Communication",
      "Content Marketing",
    ],

    icon: <FaMobileAlt />,
  },

{
    name: "VijayaSri",
    role: "Devops Engineer",
    image: "/team/viji.jpeg",

    bio: "Devops engineer with expertise in containerization, automation, and cloud infrastructure. Passionate about building scalable and reliable systems.",

    skills: [
      "Java",
      "SQL",
      "GitHub",
      "Cloud",
    ],

    icon: <FaServer />,
  },

{
    name: "Yuvarahani",
    role: "Devops Engineer",
    image: "/team/yuva.jpeg",

    bio: "Passionate about data analytics and DevOps practices. Focused on transforming complex data into meaningful insights, building efficient data solutions and deployment through automation, cloud technologies, and modern DevOps tools.",

    skills: [
      "Python",
      "SQL",
      "GitHub",
      "React",
    ],

    icon: <FaServer />,
  },
{
    name: "Sanjay",
    role: "Devops Engineer",
    image: "/team/sanjay.jpeg",

    bio: "Passionate about data analytics and DevOps practices. Focused on transforming complex data into meaningful insights, building efficient data solutions and deployment through automation, cloud technologies, and modern DevOps tools.",

    skills: [
      "Java",
      "SQL",
      "GitHub",
    ],

    icon: <FaServer />,
},

{
    name: "Vishal",
    role: "Frontend Developer",
    image: "/team/vishal.png",

    bio: "frontend developer who combines clean, efficient code with intuitive UI design to turn complex ideas into seamless, high-converting digital user experiences.",

    skills: [
      "HTML",
      "CSS",
      "JavaScript",
    ],

    icon: <FaCode />,
  },
  {
    name: "SarikaSri",
    role: "Data Analyst & DevOps Engineer",
    image: "/team/Sarika.jpeg",

    bio: "Interested in transforming data into meaningful insights and developing efficient, reliable software solutions. Passionate about exploring Java, Python, Machine Learning, Generative AI, Data Analytics, and DevOps, with a focus on continuous learning and solving real-world problems.",
    skills: [
      "Java",
      "Python",
      "Machine Learning",
      "Generative AI",
      "Data Analytics",
      "DevOps",
    ],

    icon: <FaDatabase />,
  },
{
    name: "Swathi",
    role: "Data Analyst & DevOps Engineer",
    image: "/team/swathi.jpeg",

    bio: "Passionate about data analytics, DevOps, and building practical technology solutions. Interested in working with data, automation, and modern software technologies.",
    skills: [
      "Java",
      "Python",
      "Machine Learning",
      "Generative AI",
    ],

    icon: <FaDatabase />,
  },
{
    name: "Thevanitha",
    role: "Data Analyst & DevOps Engineer",
    image: "/team/theva.jpeg",

    bio: "Passionate about data analytics, DevOps, and building practical technology solutions. Interested in working with data, automation, and modern software technologies.",
    skills: [
      "Java",
      "Python",
      "Data Science",
      "Machine Learning",
      "Generative AI",
    ],

    icon: <FaDatabase />,
  },
{
    name: "Madhan",
    role: "Data Analyst",
    image: "/team/mathan.jpeg",

    bio: "Passionate about data analytics and building practical technology solutions. Interested in working with data, automation, and modern software technologies.",
    skills: [
      "Java",
      "Data Science",
      "Machine Learning",
    ],

    icon: <FaDatabase />,
  },
{
    name: "Tamilarasi",
    role: "Full Stack Developer",
    image: "/team/tamil.jpeg",

    bio: "Passionate about building modern digital products, full-stack applications and AI-powered solutions. Focused on creating practical technology solutions for startups",
    skills: [
      "Java",
      "Python",
      "Machine Learning",
      "Generative AI",
    ],

    icon: <FaCode />,
  },
{
    name: "Hariharan",
    role: "Frontend Developer",
    image: "/team/hari.png",

    bio: "frontend developer who combines clean, efficient code with intuitive UI design to turn complex ideas into seamless, high-converting digital user experiences.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
    ],

    icon: <FaCode />,
  },
{
    name: "Soundarya",
    role: "Full Stack Developer",
    image: "/team/sound.jpeg",

    bio: "Passionate about building modern digital products, full-stack applications and AI-powered solutions. Focused on creating practical technology solutions for startups",
    skills: [
      "Java",
      "AI",
      "Frontend",
      "Backend",
      "Japanese N4",
    ],

    icon: <FaCode />,
  },
{
    name: "Vasanth",
    role: "Data Analyst",
    image: "/team/vasanth.jpeg",

    bio: "Passionate about data analytics and building practical technology solutions. Interested in working with data, automation, and modern software technologies.",
    skills: [
      "Python",
      "Data Science",
      "Machine Learning",
      "Generative AI",
    ],

    icon: <FaDatabase />,
  },
{
    name: "Mohammed Rafi",
    role: "Digital Marketing & Developer",
    image: "/team/rafi.jpeg",

    bio: "Digital marketer who combines data-backed strategies with creative storytelling to turn your online traffic into measurable business revenue.",

    skills: [
      "Marketing Automation",
      "SEO",
      "Java",
      "Frontend",
    ],

    icon: <FaMobileAlt />,
  },
{
    name: "Dhayanath",
    role: "Frontend Developer",
    image: "/team/dhaya.jpeg",

    bio: "frontend developer who combines clean, efficient code with intuitive UI design to turn complex ideas into seamless, high-converting digital user experiences.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
    ],

    icon: <FaCode />,
  },
{
    name: "Yogeshwaran",
    role: "UI/UX Designer",
    image: "/team/yogesh.jpeg",

    bio: "Turning complex ideas into seamless, high-converting digital realities through clean code and intuitive UI/UX design",
    skills: [
      "Java",
      "HTML",
      "CSS",
      "Canva",
      "Figma",
    ],

    icon: <FaPaintBrush />,
  },
{
    name: "Selva Saravanan",
    role: "Video Editior",
    image: "/team/selva.jpeg",

    bio: "The Video Editor Who handle the complete digital and content creation of the GenZTech Studios Social media platform",
    skills: [
      "Video Editing",
      "PhotoShop",
      "CapCut",
      "Canva",
      "Figma",
    ],

    icon: <FaFilm />,
  },

];

function Team() {
  const [activeMember, setActiveMember] = useState(0);
  const [showProfile, setShowProfile] = useState(false);

  const member = teamMembers[activeMember];

  const previousMember = () => {
    setShowProfile(false);

    setActiveMember(
      activeMember === 0
        ? teamMembers.length - 1
        : activeMember - 1
    );
  };

  const nextMember = () => {
    setShowProfile(false);

    setActiveMember(
      activeMember === teamMembers.length - 1
        ? 0
        : activeMember + 1
    );
  };

  return (
    <section
      id="about"
      className="relative py-20 px-6 bg-slate-950 overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 blur-[140px]" />

      <div className="relative max-w-6xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >

          <span className="inline-block px-4 py-2 rounded-full border border-purple-500 text-purple-400 mb-6">
            Meet The Team
          </span>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            The People Behind
            <span className="block bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              GenZTech Studios
            </span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A young technology team passionate about building
            meaningful digital experiences.
          </p>

        </motion.div>

        {/* Team Showcase */}
        <div className="flex items-center justify-center gap-4 md:gap-10">

          {/* Previous Button */}
          <button
            onClick={previousMember}
            className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/10 bg-white/5 hover:bg-cyan-500 hover:border-cyan-500 transition flex items-center justify-center"
          >
            <FaChevronLeft />
          </button>

          {/* Main Card */}
          <div className="w-full max-w-3xl">

            <AnimatePresence mode="wait">

              {!showProfile ? (

                /* PHOTO VIEW */
                <motion.div
                  key={`photo-${activeMember}`}
                  initial={{ opacity: 0, rotateY: -90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: 90 }}
                  transition={{ duration: 0.5 }}
                  className="relative bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden backdrop-blur-xl"
                >

                  {/* Image */}
                  <div className="h-[450px] md:h-[520px]">

                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />

                  </div>

                  {/* Bottom Information */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent">

                    <p className="text-cyan-400 mb-2">
                      {member.role}
                    </p>

                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-5 leading-tight">
                      {member.name}
                    </h3>

                    <button
                      onClick={() => setShowProfile(true)}
                      className="px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-cyan-400 transition"
                    >
                      View Profile
                    </button>

                  </div>

                </motion.div>

              ) : (

                /* PROFILE VIEW */
                <motion.div
                  key={`profile-${activeMember}`}
                  initial={{ opacity: 0, rotateY: 90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: -90 }}
                  transition={{ duration: 0.5 }}
                  className="min-h-[520px] bg-white/5 border border-white/10 rounded-[2rem] p-8 md:p-14 backdrop-blur-xl flex flex-col justify-center"
                >

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center text-2xl mb-8">
                    {member.icon}
                  </div>

                  <p className="text-cyan-400 mb-3">
                    {member.role}
                  </p>

                  <h3 className="text-4xl md:text-5xl font-bold mb-6">
                    {member.name}
                  </h3>

                  <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-2xl">
                    {member.bio}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-3 mb-10">

                    {member.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300"
                      >
                        {skill}
                      </span>
                    ))}

                  </div>

                  <button
                    onClick={() => setShowProfile(false)}
                    className="w-fit px-6 py-3 rounded-full border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white transition"
                  >
                    ← Back to Photo
                  </button>

                </motion.div>

              )}

            </AnimatePresence>

          </div>

          {/* Next Button */}
          <button
            onClick={nextMember}
            className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/10 bg-white/5 hover:bg-purple-500 hover:border-purple-500 transition flex items-center justify-center"
          >
            <FaChevronRight />
          </button>

        </div>

        {/* Member Indicator */}
        <div className="flex justify-center gap-2 mt-8">

          {teamMembers.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setActiveMember(index);
                setShowProfile(false);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeMember
                  ? "w-8 bg-cyan-400"
                  : "w-2 bg-white/20"
              }`}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default Team;