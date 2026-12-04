import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Explore", id: "explore" },
  { name: "Projects", id: "projects" },
  { name: "Team", id: "team" },
  { name: "Journey", id: "journey" },
  { name: "Contact", id: "contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  // Track scroll position for header shadow & active section highlight
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      if (!isHomePage) return;

      const scrollPosition = window.scrollY + 140;

      for (let i = navLinks.length - 1; i >= 0; i--) {
        const section = document.getElementById(navLinks[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  // Close mobile menu on Escape key or window resize to desktop
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const getHref = (id) => (isHomePage ? `#${id}` : `/#${id}`);

  const handleNavClick = (id) => {
    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <nav
      aria-label="Primary Navigation"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#050A1B]/95 backdrop-blur-lg border-white/15 shadow-lg shadow-black/30"
          : "bg-[#050A1B]/85 backdrop-blur-md border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-4 flex justify-between items-center">
        {/* Brand Logo */}
        <a
          href={getHref("home")}
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 shrink-0">
            <img
              src="/logo.png"
              alt="GenZTech Studios Logo"
              className="w-full h-full object-contain"
            />
          </div>

          <span className="text-xl sm:text-2xl font-bold tracking-wide text-white whitespace-nowrap group-hover:text-cyan-400 transition-colors duration-200">
            GenZTech Studios
          </span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = isHomePage && activeSection === link.id;

            return (
              <li key={link.id}>
                <a
                  href={getHref(link.id)}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative py-1 transition-colors duration-200 ${
                    isActive
                      ? "text-cyan-400 font-semibold"
                      : "text-gray-300 hover:text-cyan-400"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute left-0 right-0 -bottom-1 h-0.5 rounded-full bg-cyan-400"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href={getHref("contact")}
            onClick={() => handleNavClick("contact")}
            className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors duration-200"
          >
            Collaborate
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          className="lg:hidden text-2xl text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden bg-[#050A1B] border-t border-white/10 shadow-2xl overflow-hidden"
          >
            <ul className="flex flex-col items-center gap-4 py-6 px-5">
              {navLinks.map((link) => {
                const isActive = isHomePage && activeSection === link.id;

                return (
                  <li key={link.id} className="w-full text-center">
                    <a
                      href={getHref(link.id)}
                      onClick={() => handleNavClick(link.id)}
                      className={`block py-2 text-base font-medium transition-colors duration-200 ${
                        isActive
                          ? "text-cyan-400 font-semibold"
                          : "text-gray-300 hover:text-cyan-400"
                      }`}
                    >
                      {link.name}
                    </a>
                  </li>
                );
              })}

              <li className="pt-2">
                <a
                  href={getHref("contact")}
                  onClick={() => handleNavClick("contact")}
                  className="inline-block px-7 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors duration-200"
                >
                  Collaborate
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;