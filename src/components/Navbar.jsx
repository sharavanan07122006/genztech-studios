import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "#" },
    { name: "Services", path: "#services" },
    { name: "Features", path: "#features" }, 
    { name: "Expertise", path: "#portfolio" },
    { name: "About", path: "#about" },
    { name: "Pricing", path: "#pricing" },
    { name: "FAQ", path: "#faq" },
    { name: "Contact", path: "#contact" },
  ];

  // Close mobile menu after clicking a navigation link
  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav
      className="
        fixed
        top-0
        left-0
        w-full
        z-50
        bg-slate-950/80
        backdrop-blur-lg
        border-b
        border-white/10
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-5
          sm:px-6
          py-4
          flex
          justify-between
          items-center
        "
      >
        {/* =========================
            LOGO
        ========================== */}

        <div className="flex items-center gap-3">
  {/* Logo */}
  <div className="w-10 h-10 shrink-0">
    <img
      src="/logo.png"
      alt="GenZTech Studios Logo"
      className="w-full h-full object-contain"
    />
  </div>

          <h1
            className="
              text-xl
              sm:text-2xl
              font-bold
              tracking-wide
              whitespace-nowrap
            "
          >
            GenZTech Studios
          </h1>
        </div>

        {/* =========================
            DESKTOP MENU
        ========================== */}

        <ul
          className="
            hidden
            lg:flex
            items-center
            gap-7
            text-gray-300
          "
        >
          {navLinks.map((link, index) => (
            <li key={index}>
              <a
                href={link.path}
                onClick={handleNavClick}
                className="
                  hover:text-cyan-400
                  transition
                  duration-300
                  cursor-pointer
                "
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* =========================
            DESKTOP BUTTONS
        ========================== */}

        <div className="hidden lg:flex gap-4">
      

          <a
            href="#contact"
            className="
              px-5
              py-2
              rounded-full
              bg-gradient-to-r
              from-cyan-500
              to-purple-600
              hover:scale-105
              transition
              duration-300
              flex
              items-center
              justify-center
            "
          >
            Get Started
          </a>
        </div>

        {/* =========================
            MOBILE MENU BUTTON
        ========================== */}

        <button
          className="
            lg:hidden
            text-2xl
            text-white
            p-2
          "
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* =========================
          MOBILE MENU
      ========================== */}

      {menuOpen && (
        <div
          className="
            lg:hidden
            bg-slate-950
            border-t
            border-white/10
            shadow-xl
          "
        >
          <ul
            className="
              flex
              flex-col
              items-center
              gap-5
              py-6
              text-gray-300
            "
          >
            {navLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={link.path}
                  onClick={handleNavClick}
                  className="
                    block
                    hover:text-cyan-400
                    transition
                    duration-300
                    cursor-pointer
                    text-base
                  "
                >
                  {link.name}
                </a>
              </li>
            ))}

            {/* Login */}

        

            {/* Get Started */}

            <a
              href="#contact"
              onClick={handleNavClick}
              className="
                px-6
                py-2
                rounded-full
                bg-gradient-to-r
                from-cyan-500
                to-purple-600
                hover:scale-105
                transition
                duration-300
              "
            >
              Get Started
            </a>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;