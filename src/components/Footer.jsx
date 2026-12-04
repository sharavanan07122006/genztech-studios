import { Link } from "react-router-dom";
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
    { name: "Home", path: "#home" },
    { name: "About Us", path: "#about" },
    { name: "What We Explore", path: "#explore" },
    { name: "Our Projects", path: "#projects" },
    { name: "Our Team", path: "#team" },
    { name: "Our Journey", path: "#journey" },
    { name: "Contact", path: "#contact" },
  ];

  const domains = [
    "Full Stack & Web Development",
    "Mobile Development",
    "AI & Intelligent Systems",
    "Data Analytics & Science",
    "Cloud & DevOps",
    "UI/UX Design",
  ];

  return (
    <footer className="bg-[#050A1B] border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Team Identity */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 shrink-0">
                <img
                  src="/logo.png"
                  alt="GenZTech Studios Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <span className="text-xl font-bold text-white">
                GenZTech Studios
              </span>
            </a>

            <p className="text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
              We Learn. We Build. We Grow Together.
            </p>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
              An engineering student technology team collaborating on practical
              projects, exploring modern stacks, and growing technical skills
              together.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/sharavanan07122006"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-cyan-400/50 transition-colors"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/sharavanan-r-112635357/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-colors"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://wa.me/917339172590"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-green-400 hover:border-green-400/50 transition-colors"
              >
                <FaWhatsapp />
              </a>

              <a
                href="mailto:genztechstudios028@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-colors"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold text-base mb-5">
              Navigation
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.path}
                    className="text-gray-400 text-sm hover:text-cyan-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Focus Domains */}
          <div>
            <h3 className="text-white font-semibold text-base mb-5">
              What We Explore
            </h3>

            <ul className="space-y-3">
              {domains.map((domain) => (
                <li key={domain}>
                  <a
                    href="#explore"
                    className="text-gray-400 text-sm hover:text-cyan-400 transition-colors"
                  >
                    {domain}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-semibold text-base mb-5">
              Connect With Us
            </h3>

            <div className="space-y-4">
              <a
                href="mailto:genztechstudios028@gmail.com"
                className="flex items-start gap-3 group"
              >
                <FaEnvelope className="text-cyan-400 mt-1 shrink-0" />
                <span className="text-gray-400 text-sm break-all group-hover:text-cyan-400 transition-colors">
                  genztechstudios028@gmail.com
                </span>
              </a>

              <a
                href="https://wa.me/917339172590"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <FaWhatsapp className="text-green-400 shrink-0" />
                <span className="text-gray-400 text-sm group-hover:text-green-400 transition-colors">
                  +91 73391 72590
                </span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center mt-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
              >
                Collaborate With Us
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-14 pt-7">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © {currentYear} GenZTech Studios — Engineering Student Technology
              Team.
            </p>

            <div className="flex items-center gap-5 text-sm">
              <Link
                to="/privacy"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                Privacy Policy
              </Link>

              <Link
                to="/terms"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                Terms &amp; Conditions
              </Link>
            </div>

            <a
              href="#home"
              aria-label="Back to top"
              className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-colors"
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