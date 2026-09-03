import {
  FaWhatsapp,
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "#" },
    { name: "Services", path: "#services" },
    { name: "Features", path: "#features" },
    { name: "Expertise", path: "#portfolio" },
    { name: "About", path: "#about" },
    { name: "Pricing", path: "#pricing" },
    { name: "Contact", path: "#contact" },
  ];

  const services = [
    "Web Development",
    "Mobile Development",
    "AI & GenAI",
    "UI/UX Design",
    "Custom Software",
  ];

  return (
    <footer className="bg-slate-950 border-t border-white/10 relative">
      {/* =========================
          MAIN FOOTER
      ========================== */}

      <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* =========================
              COMPANY
          ========================== */}

          <div className="sm:col-span-2 lg:col-span-1">

            {/* Logo */}

            <a
              href="#"
              className="flex items-center gap-3 mb-6"
            >
              <div
                className="
                  w-11
                  h-11
                  rounded-full
                  bg-gradient-to-r
                  from-cyan-500
                  to-purple-600
                  flex
                  items-center
                  justify-center
                  text-white
                  font-bold
                  text-xl
                  shrink-0
                "
              >
                G
              </div>

              <span className="text-xl sm:text-2xl font-bold text-white">
                GenZTech Studios
              </span>
            </a>

            <p
              className="
                text-gray-400
                text-sm
                leading-relaxed
                max-w-sm
                mb-6
              "
            >
              Building modern websites, mobile applications,
              AI-powered solutions and digital experiences for
              startups and growing businesses.
            </p>

            {/* Social Links */}

            <div className="flex items-center gap-3">

              <a
                href="https://https://github.com/sharavanan07122006"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-white/5
                  border
                  border-white/10
                  flex
                  items-center
                  justify-center
                  text-gray-400
                  hover:text-white
                  hover:border-cyan-500
                  hover:bg-cyan-500/10
                  transition
                  duration-300
                "
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/sharavanan-r-112635357/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-white/5
                  border
                  border-white/10
                  flex
                  items-center
                  justify-center
                  text-gray-400
                  hover:text-cyan-400
                  hover:border-cyan-500
                  hover:bg-cyan-500/10
                  transition
                  duration-300
                "
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://wa.me/917339172590"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-white/5
                  border
                  border-white/10
                  flex
                  items-center
                  justify-center
                  text-gray-400
                  hover:text-green-400
                  hover:border-green-500
                  hover:bg-green-500/10
                  transition
                  duration-300
                "
              >
                <FaWhatsapp />
              </a>

              <a
                href="mailto:genztechstudios028@gmail.com"
                aria-label="Email"
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-white/5
                  border
                  border-white/10
                  flex
                  items-center
                  justify-center
                  text-gray-400
                  hover:text-cyan-400
                  hover:border-cyan-500
                  hover:bg-cyan-500/10
                  transition
                  duration-300
                "
              >
                <FaEnvelope />
              </a>

            </div>
          </div>

          {/* =========================
              QUICK LINKS
          ========================== */}

          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">

              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.path}
                    className="
                      text-gray-400
                      text-sm
                      hover:text-cyan-400
                      transition
                      duration-300
                    "
                  >
                    {link.name}
                  </a>
                </li>
              ))}

            </ul>
          </div>

          {/* =========================
              SERVICES
          ========================== */}

          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Services
            </h3>

            <ul className="space-y-3">

              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href="#services"
                    className="
                      text-gray-400
                      text-sm
                      hover:text-cyan-400
                      transition
                      duration-300
                    "
                  >
                    {service}
                  </a>
                </li>
              ))}

            </ul>
          </div>

          {/* =========================
              CONTACT
          ========================== */}

          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Get In Touch
            </h3>

            <div className="space-y-4">

              {/* Email */}

              <a
                href="mailto:genztechstudios028@gmail.com"
                className="
                  flex
                  items-start
                  gap-3
                  group
                "
              >
                <FaEnvelope className="text-cyan-400 mt-1 shrink-0" />

                <span
                  className="
                    text-gray-400
                    text-sm
                    break-all
                    group-hover:text-cyan-400
                    transition
                  "
                >
                  genztechstudios028@gmail.com
                </span>
              </a>

              {/* WhatsApp */}

              <a
                href="https://wa.me/917339172590"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex
                  items-center
                  gap-3
                  group
                "
              >
                <FaWhatsapp className="text-green-400 shrink-0" />

                <span
                  className="
                    text-gray-400
                    text-sm
                    group-hover:text-green-400
                    transition
                  "
                >
                  +91 73391 72590
                </span>
              </a>

              {/* CTA */}

              <a
                href="#contact"
                className="
                  inline-flex
                  items-center
                  justify-center
                  mt-3
                  px-6
                  py-3
                  rounded-full
                  bg-gradient-to-r
                  from-cyan-500
                  to-purple-600
                  text-white
                  text-sm
                  font-semibold
                  hover:scale-105
                  transition
                  duration-300
                "
              >
                Start a Project
              </a>

            </div>
          </div>

        </div>

        {/* =========================
            DIVIDER
        ========================== */}

        <div className="border-t border-white/10 mt-14 pt-7">

          <div
            className="
              flex
              flex-col
              md:flex-row
              items-center
              justify-between
              gap-5
            "
          >

            {/* Copyright */}

            <p className="text-gray-500 text-sm text-center md:text-left">
              © {currentYear} GenZTech Studios. All rights reserved.
            </p>

            {/* Legal Links */}

            <div className="flex items-center gap-5 text-sm">

              <a
                href="/privacy"
                className="
                  text-gray-500
                  hover:text-cyan-400
                  transition
                "
              >
                Privacy Policy
              </a>

              <a
                href="/terms"
                className="
                  text-gray-500
                  hover:text-cyan-400
                  transition
                "
              >
                Terms & Conditions
              </a>

            </div>

            {/* Back To Top */}

            <a
              href="#"
              aria-label="Back to top"
              className="
                w-10
                h-10
                rounded-full
                border
                border-white/10
                bg-white/5
                flex
                items-center
                justify-center
                text-gray-400
                hover:text-cyan-400
                hover:border-cyan-500
                transition
                duration-300
              "
            >
              <FaArrowUp />
            </a>

          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;