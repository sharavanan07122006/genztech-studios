import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What services does GenZTech Studios provide?",
      answer:
        "We provide modern web development, mobile application development, backend development, AI and GenAI solutions, database integration, and deployment services.",
    },

    {
      question: "How much does a website or application cost?",
      answer:
        "Our projects start from ₹4,999+. The final cost depends on the project's features, design, technology, complexity, and requirements.",
    },

    {
      question: "Can you build custom web applications?",
      answer:
        "Yes. We can build customized web applications based on your business requirements, including frontend, backend, databases, authentication, APIs, and deployment.",
    },

    {
      question: "Do you develop mobile applications?",
      answer:
        "Yes. We develop cross-platform mobile applications using modern technologies for Android and iOS.",
    },

    {
      question: "Can you integrate AI into an existing application?",
      answer:
        "Yes. We can integrate AI-powered features such as intelligent assistants, automation, AI APIs, chatbots, and other Generative AI capabilities.",
    },

    {
      question: "How long does a project usually take?",
      answer:
        "Project timelines depend on the scope and complexity. After understanding your requirements, we provide an estimated development timeline before starting.",
    },

    {
      question: "Do you provide deployment support?",
      answer:
        "Yes. We can help configure and deploy your application using suitable cloud and hosting platforms based on the project's requirements.",
    },

    {
      question: "How can I start a project with GenZTech Studios?",
      answer:
        "Simply contact us through the contact section. Share your requirements with us, and we will discuss the project, requirements, timeline, and pricing with you.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="
        relative
        py-24
        sm:py-28
        lg:py-32
        px-5
        sm:px-6
        overflow-hidden
      "
    >
      {/* Background Glow */}

      <div className="absolute top-10 right-0 w-72 h-72 bg-purple-500/10 blur-[120px] pointer-events-none" />

      <div className="absolute bottom-10 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto">

        {/* =========================
            HEADER
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-4">
            FAQ
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Frequently Asked
            <span className="block bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>

          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Have questions about our services, pricing, or development
            process? Find the answers below.
          </p>
        </motion.div>

        {/* =========================
            FAQ LIST
        ========================== */}

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                }}
                className={`
                  rounded-2xl
                  border
                  overflow-hidden
                  transition-all
                  duration-300
                  ${
                    isOpen
                      ? "border-cyan-400/40 bg-white/[0.06]"
                      : "border-white/10 bg-white/[0.03] hover:border-white/20"
                  }
                `}
              >
                {/* Question */}

                <button
                  onClick={() => toggleFAQ(index)}
                  className="
                    w-full
                    flex
                    items-center
                    justify-between
                    gap-5
                    text-left
                    px-5
                    sm:px-7
                    py-5
                    sm:py-6
                    focus:outline-none
                  "
                >
                  <span
                    className={`
                      text-base
                      sm:text-lg
                      font-semibold
                      transition-colors
                      duration-300
                      ${
                        isOpen
                          ? "text-cyan-400"
                          : "text-gray-200"
                      }
                    `}
                  >
                    {faq.question}
                  </span>

                  <span
                    className="
                      flex-shrink-0
                      w-9
                      h-9
                      rounded-full
                      border
                      border-white/10
                      flex
                      items-center
                      justify-center
                      text-cyan-400
                    "
                  >
                    {isOpen ? (
                      <FaMinus className="text-xs" />
                    ) : (
                      <FaPlus className="text-xs" />
                    )}
                  </span>
                </button>

                {/* Answer */}

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.3,
                      }}
                    >
                      <div className="px-5 sm:px-7 pb-6">
                        <div className="h-px bg-white/10 mb-5" />

                        <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* =========================
            BOTTOM CTA
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 text-sm sm:text-base mb-4">
            Still have a question?
          </p>

          <a
            href="#contact"
            className="
              inline-flex
              items-center
              justify-center
              px-7
              py-3
              rounded-full
              border
              border-cyan-400/40
              text-cyan-400
              hover:bg-cyan-400
              hover:text-slate-950
              transition-all
              duration-300
            "
          >
            Talk to Us
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default FAQ;