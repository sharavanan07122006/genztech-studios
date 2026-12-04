import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaWhatsapp,
  FaPhoneAlt,
  FaPaperPlane,
  FaCheckCircle,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSubmitted(false);

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,

            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            service: formData.service,
            message: formData.message,

            subject: `New Project Enquiry - ${formData.service}`,
            from_name: "GenZTech Studios Website",
          }),
        }
      );

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);

        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        });

        setTimeout(() => {
          setSubmitted(false);
        }, 5000);
      } else {
        setError(
          "Something went wrong. Please try again."
        );
      }
    } catch (err) {
      console.error("Contact form error:", err);

      setError(
        "Unable to send your message. Please check your internet connection."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="
        py-20
        px-5
        sm:px-6
        bg-slate-950
        relative
        overflow-hidden
      "
    >
      {/* =========================
          BACKGROUND GLOW
      ========================== */}

      <div
        className="
          absolute
          top-0
          left-0
          w-72
          sm:w-96
          h-72
          sm:h-96
          bg-cyan-500/10
          blur-[120px]
          rounded-full
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          bottom-0
          right-0
          w-72
          sm:w-96
          h-72
          sm:h-96
          bg-purple-500/10
          blur-[120px]
          rounded-full
          pointer-events-none
        "
      />

      {/* =========================
          MAIN CONTAINER
      ========================== */}

      <div
        className="
          max-w-7xl
          mx-auto
          relative
          z-10
        "
      >
        {/* =========================
            HEADING
        ========================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="
            text-center
            mb-16
          "
        >
          <span
            className="
              inline-block
              px-4
              py-2
              rounded-full
              border
              border-cyan-500/50
              bg-cyan-500/5
              text-cyan-400
              mb-6
              text-sm
              sm:text-base
            "
          >
            Let's Work Together
          </span>

          <h2
            className="
              text-4xl
              sm:text-5xl
              md:text-6xl
              font-bold
              text-white
              mb-6
            "
          >
            Have a{" "}
            <span
              className="
                bg-gradient-to-r
                from-cyan-400
                to-purple-500
                bg-clip-text
                text-transparent
              "
            >
              Project
            </span>
            ?
          </h2>

          <p
            className="
              max-w-2xl
              mx-auto
              text-gray-400
              text-base
              sm:text-lg
              leading-relaxed
            "
          >
            Tell us about your idea, business or project.
            We will get back to you and discuss how
            GenZTech Studios can help bring it to life.
          </p>
        </motion.div>

        {/* =========================
            CONTACT GRID
        ========================== */}

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-10
            lg:gap-14
            items-start
          "
        >
          {/* =========================
              LEFT CONTACT INFO
          ========================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
            }}
          >
            <h3
              className="
                text-2xl
                sm:text-3xl
                font-bold
                text-white
                mb-4
              "
            >
              Let's build something great.
            </h3>

            <p
              className="
                text-gray-400
                leading-relaxed
                mb-8
                max-w-lg
              "
            >
              Whether you need a modern website, mobile
              application, AI-powered solution or a complete
              digital product, we would love to hear from you.
            </p>

            {/* Email */}

            <a
              href="mailto:genztechstudios028@gmail.com"
              className="
                flex
                items-center
                gap-4
                p-5
                mb-4
                rounded-2xl
                bg-white/5
                border
                border-white/10
                hover:border-cyan-500/50
                hover:bg-white/10
                transition
                duration-300
                group
              "
            >
              <div
                className="
                  w-12
                  h-12
                  rounded-xl
                  bg-cyan-500/10
                  flex
                  items-center
                  justify-center
                  text-cyan-400
                  text-xl
                  group-hover:scale-110
                  transition
                "
              >
                <FaEnvelope />
              </div>

              <div>
                <p className="text-gray-500 text-sm">
                  Email
                </p>

                <p
                  className="
                    text-white
                    font-medium
                    break-all
                  "
                >
                  genztechstudios028@gmail.com
                </p>
              </div>
            </a>

            {/* WhatsApp */}

            <a
              href="https://wa.me/917339172590"
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex
                items-center
                gap-4
                p-5
                mb-4
                rounded-2xl
                bg-white/5
                border
                border-white/10
                hover:border-green-500/50
                hover:bg-white/10
                transition
                duration-300
                group
              "
            >
              <div
                className="
                  w-12
                  h-12
                  rounded-xl
                  bg-green-500/10
                  flex
                  items-center
                  justify-center
                  text-green-400
                  text-xl
                  group-hover:scale-110
                  transition
                "
              >
                <FaWhatsapp />
              </div>

              <div>
                <p className="text-gray-500 text-sm">
                  WhatsApp
                </p>

                <p className="text-white font-medium">
                  +91 73391 72590
                </p>
              </div>
            </a>

            {/* Phone */}

            <a
              href="tel:+917539929007"
              className="
                flex
                items-center
                gap-4
                p-5
                mb-8
                rounded-2xl
                bg-white/5
                border
                border-white/10
                hover:border-purple-500/50
                hover:bg-white/10
                transition
                duration-300
                group
              "
            >
              <div
                className="
                  w-12
                  h-12
                  rounded-xl
                  bg-purple-500/10
                  flex
                  items-center
                  justify-center
                  text-purple-400
                  text-xl
                  group-hover:scale-110
                  transition
                "
              >
                <FaPhoneAlt />
              </div>

              <div>
                <p className="text-gray-500 text-sm">
                  Phone
                </p>

                <p className="text-white font-medium">
                  +91 75399 29007
                </p>
              </div>
            </a>

            {/* Location */}

            <div
              className="
                flex
                items-center
                gap-4
                p-5
                rounded-2xl
                bg-gradient-to-r
                from-cyan-500/10
                to-purple-500/10
                border
                border-white/10
              "
            >
              <div
                className="
                  w-12
                  h-12
                  rounded-xl
                  bg-white/5
                  flex
                  items-center
                  justify-center
                  text-cyan-400
                  text-xl
                "
              >
                <FaMapMarkerAlt />
              </div>

              <div>
                <p className="text-gray-500 text-sm">
                  Based In
                </p>

                <p className="text-white font-medium">
                  Kongunadu College of Engineering & Technology, Trichy.
                </p>
              </div>
            </div>
          </motion.div>

          {/* =========================
              RIGHT CONTACT FORM
          ========================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
            }}
            className="
              bg-white/5
              border
              border-white/10
              rounded-3xl
              p-6
              sm:p-8
              backdrop-blur-xl
            "
          >
            {/* SUCCESS MESSAGE */}

            {submitted && (
              <div
                className="
                  mb-6
                  p-5
                  rounded-2xl
                  bg-green-500/10
                  border
                  border-green-500/30
                  flex
                  items-start
                  gap-4
                "
              >
                <FaCheckCircle
                  className="
                    text-green-400
                    text-xl
                    mt-1
                    shrink-0
                  "
                />

                <div>
                  <h4
                    className="
                      text-green-400
                      font-semibold
                      mb-1
                    "
                  >
                    Message Received!
                  </h4>

                  <p className="text-gray-400 text-sm">
                    Thank you for contacting GenZTech
                    Studios. We'll get back to you soon.
                  </p>
                </div>
              </div>
            )}

            {/* ERROR MESSAGE */}

            {error && (
              <div
                className="
                  mb-6
                  p-4
                  rounded-2xl
                  bg-red-500/10
                  border
                  border-red-500/30
                  text-red-400
                  text-sm
                "
              >
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* Name */}

              <div>
                <label
                  htmlFor="name"
                  className="
                    block
                    text-gray-300
                    text-sm
                    font-medium
                    mb-2
                  "
                >
                  Your Name
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className="
                    w-full
                    px-4
                    py-3.5
                    rounded-xl
                    bg-slate-900
                    border
                    border-white/10
                    text-white
                    placeholder:text-gray-600
                    outline-none
                    focus:border-cyan-500
                    transition
                  "
                />
              </div>

              {/* Email */}

              <div>
                <label
                  htmlFor="email"
                  className="
                    block
                    text-gray-300
                    text-sm
                    font-medium
                    mb-2
                  "
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="
                    w-full
                    px-4
                    py-3.5
                    rounded-xl
                    bg-slate-900
                    border
                    border-white/10
                    text-white
                    placeholder:text-gray-600
                    outline-none
                    focus:border-cyan-500
                    transition
                  "
                />
              </div>

              {/* Phone */}

              <div>
                <label
                  htmlFor="phone"
                  className="
                    block
                    text-gray-300
                    text-sm
                    font-medium
                    mb-2
                  "
                >
                  Phone / WhatsApp
                </label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="
                    w-full
                    px-4
                    py-3.5
                    rounded-xl
                    bg-slate-900
                    border
                    border-white/10
                    text-white
                    placeholder:text-gray-600
                    outline-none
                    focus:border-cyan-500
                    transition
                  "
                />
              </div>

              {/* Service */}

              <div>
                <label
                  htmlFor="service"
                  className="
                    block
                    text-gray-300
                    text-sm
                    font-medium
                    mb-2
                  "
                >
                  What do you need?
                </label>

                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="
                    w-full
                    px-4
                    py-3.5
                    rounded-xl
                    bg-slate-900
                    border
                    border-white/10
                    text-gray-300
                    outline-none
                    focus:border-cyan-500
                    transition
                  "
                >
                  <option value="">
                    Select a service
                  </option>

                  <option value="Web Development">
                    Web Development
                  </option>

                  <option value="Mobile Development">
                    Mobile Development
                  </option>

                  <option value="AI & GenAI">
                    AI & GenAI
                  </option>

                  <option value="UI/UX Design">
                    UI/UX Design
                  </option>

                  <option value="Custom Software">
                    Custom Software
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              {/* Message */}

              <div>
                <label
                  htmlFor="message"
                  className="
                    block
                    text-gray-300
                    text-sm
                    font-medium
                    mb-2
                  "
                >
                  Project Details
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Tell us about your project..."
                  className="
                    w-full
                    px-4
                    py-3.5
                    rounded-xl
                    bg-slate-900
                    border
                    border-white/10
                    text-white
                    placeholder:text-gray-600
                    outline-none
                    focus:border-cyan-500
                    transition
                    resize-none
                  "
                />
              </div>

              {/* Submit */}

              <button
                type="submit"
                disabled={loading}
                className="
                  w-full
                  py-4
                  rounded-xl
                  bg-gradient-to-r
                  from-cyan-500
                  to-purple-600
                  text-white
                  font-semibold
                  flex
                  items-center
                  justify-center
                  gap-3
                  hover:scale-[1.02]
                  hover:shadow-xl
                  hover:shadow-cyan-500/20
                  transition
                  duration-300
                  disabled:opacity-60
                  disabled:cursor-not-allowed
                  disabled:hover:scale-100
                "
              >
                {loading ? (
                  <>
                    <span
                      className="
                        w-5
                        h-5
                        border-2
                        border-white/30
                        border-t-white
                        rounded-full
                        animate-spin
                      "
                    />

                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane />

                    Send Project Enquiry
                  </>
                )}
              </button>
            </form>

            {/* WhatsApp Direct CTA */}

            <div
              className="
                mt-6
                pt-6
                border-t
                border-white/10
                text-center
              "
            >
              <p className="text-gray-500 text-sm mb-3">
                Prefer a quick conversation?
              </p>

              <a
                href="https://wa.me/917339172590?text=Hello%20GenZTech%20Studios%2C%20I%20am%20interested%20in%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  px-6
                  py-3
                  rounded-full
                  border
                  border-green-500/40
                  text-green-400
                  hover:bg-green-500/10
                  transition
                  duration-300
                  font-medium
                "
              >
                <FaWhatsapp />

                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>

        {/* =========================
            BOTTOM CTA
        ========================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
            delay: 0.2,
          }}
          className="
            mt-16
            text-center
            p-8
            rounded-3xl
            border
            border-white/10
            bg-gradient-to-r
            from-cyan-500/5
            to-purple-500/5
          "
        >
          <h3
            className="
              text-xl
              sm:text-2xl
              font-bold
              text-white
              mb-3
            "
          >
            Ready to turn your idea into reality?
          </h3>

          <p
            className="
              text-gray-500
              text-sm
              sm:text-base
              mb-5
            "
          >
            Let's start a conversation about your project.
          </p>

          <a
            href="https://wa.me/917339172590"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              gap-2
              px-7
              py-3.5
              rounded-full
              bg-green-500
              hover:bg-green-600
              text-white
              font-semibold
              transition
              duration-300
              hover:scale-105
            "
          >
            <FaWhatsapp />

            Chat With Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;