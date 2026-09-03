import { motion } from "framer-motion";
import {
  FaCheck,
  FaRocket,
  FaBuilding,
  FaCogs,
  FaArrowRight,
} from "react-icons/fa";

function Pricing() {
  const plans = [
    {
      icon: <FaRocket />,
      name: "Starter",
      price: "₹4,999+",
      description:
        "Perfect for individuals, creators, and small businesses looking to build their digital presence.",
      features: [
        "Landing page / basic website",
        "Responsive design",
        "Modern UI/UX",
        "Contact form",
        "Basic animations",
        "Basic SEO setup",
      ],
      popular: false,
    },

    {
      icon: <FaBuilding />,
      name: "Business",
      price: "₹9,999+",
      description:
        "A complete website solution for businesses and organizations ready to grow online.",
      features: [
        "Multi-page website",
        "Custom UI/UX",
        "Responsive design",
        "Backend/API integration",
        "Database integration",
        "SEO basics",
        "Deployment support",
      ],
      popular: true,
    },

    {
      icon: <FaCogs />,
      name: "Custom",
      price: "₹19,999+",
      description:
        "For businesses that need a custom web, mobile, AI, or full-stack digital solution.",
      features: [
        "Web applications",
        "Mobile applications",
        "AI & GenAI integration",
        "Custom backend & APIs",
        "Database architecture",
        "Authentication systems",
        "Cloud deployment",
        "Advanced requirements",
      ],
      popular: false,
    },
  ];

  return (
    <section
      id="pricing"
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

      <div className="absolute top-20 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* =========================
            HEADER
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-4">
            Simple & Transparent
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Plans That Fit
            <span className="block bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Your Requirements
            </span>
          </h2>

          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            Start with a package that fits your needs. Every project can be
            customized based on your requirements, features, and complexity.
          </p>
        </motion.div>

        {/* =========================
            PRICING CARDS
        ========================== */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{ y: -8 }}
              className={`
                relative
                flex
                flex-col
                p-7
                sm:p-8
                rounded-3xl
                border
                backdrop-blur-xl
                transition-all
                duration-300
                ${
                  plan.popular
                    ? "border-cyan-400/50 bg-gradient-to-b from-cyan-500/10 to-purple-500/10 shadow-[0_20px_70px_rgba(34,211,238,0.08)]"
                    : "border-white/10 bg-white/[0.04] hover:border-cyan-400/30 hover:bg-white/[0.07]"
                }
              `}
            >
              {/* Popular Badge */}

              {plan.popular && (
                <div
                  className="
                    absolute
                    top-5
                    right-5
                    px-3
                    py-1
                    rounded-full
                    bg-gradient-to-r
                    from-cyan-500
                    to-purple-600
                    text-xs
                    font-semibold
                  "
                >
                  Most Popular
                </div>
              )}

              {/* Icon */}

              <div
                className="
                  w-14
                  h-14
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  text-xl
                  text-cyan-400
                  bg-cyan-400/10
                  border
                  border-cyan-400/20
                  mb-6
                "
              >
                {plan.icon}
              </div>

              {/* Plan Name */}

              <h3 className="text-2xl font-bold mb-3">
                {plan.name}
              </h3>

              {/* Description */}

              <p className="text-gray-400 leading-relaxed mb-7 min-h-[80px]">
                {plan.description}
              </p>

              {/* Price */}

              <div className="mb-7">
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                  Starting from
                </p>

                <span
                  className="
                    text-3xl
                    sm:text-4xl
                    font-bold
                    bg-gradient-to-r
                    from-cyan-400
                    to-purple-500
                    bg-clip-text
                    text-transparent
                  "
                >
                  {plan.price}
                </span>

                <p className="text-gray-500 text-sm mt-1">
                  Final quote based on requirements
                </p>
              </div>

              {/* Divider */}

              <div className="h-px bg-white/10 mb-7" />

              {/* Features */}

              <div className="space-y-4 flex-1">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-3"
                  >
                    <div
                      className="
                        mt-0.5
                        w-5
                        h-5
                        rounded-full
                        flex
                        items-center
                        justify-center
                        bg-cyan-400/10
                        text-cyan-400
                        flex-shrink-0
                      "
                    >
                      <FaCheck className="text-[10px]" />
                    </div>

                    <span className="text-gray-300 text-sm sm:text-base">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA */}

              <a
                href="#contact"
                className={`
                  mt-8
                  w-full
                  py-3.5
                  rounded-full
                  flex
                  items-center
                  justify-center
                  gap-2
                  font-semibold
                  transition-all
                  duration-300
                  ${
                    plan.popular
                      ? "bg-gradient-to-r from-cyan-500 to-purple-600 hover:scale-[1.03]"
                      : "border border-white/15 hover:border-cyan-400 hover:text-cyan-400"
                  }
                `}
              >
                Get Started

                <FaArrowRight className="text-sm" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* =========================
            BOTTOM NOTE
        ========================== */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-500 text-sm sm:text-base">
            Have a different requirement?{" "}
            <a
              href="#contact"
              className="text-cyan-400 hover:text-cyan-300 transition"
            >
              Talk to us about a custom solution.
            </a>
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Pricing;