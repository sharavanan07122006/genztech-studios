import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      className="
        min-h-screen
        pt-24
        sm:pt-28
        pb-16
        sm:pb-24
        px-4
        sm:px-6
        flex
        items-center
        justify-center
        relative
        overflow-hidden
        bg-slate-950
        text-white
      "
    >
      {/* =========================
          BACKGROUND GLOW
      ========================== */}

      <div
        className="
          absolute
          top-0
          left-[-120px]
          sm:left-[-80px]
          w-64
          sm:w-96
          h-64
          sm:h-96
          bg-cyan-500/20
          blur-[100px]
          sm:blur-[130px]
          rounded-full
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          bottom-0
          right-[-120px]
          sm:right-[-80px]
          w-64
          sm:w-96
          h-64
          sm:h-96
          bg-purple-600/20
          blur-[100px]
          sm:blur-[130px]
          rounded-full
          pointer-events-none
        "
      />

      {/* Subtle Center Glow */}

      <div
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-72
          sm:w-[500px]
          h-72
          sm:h-[500px]
          bg-cyan-500/5
          blur-[100px]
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
          w-full
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-12
          lg:gap-16
          items-center
          relative
          z-10
        "
      >

        {/* =========================
            LEFT CONTENT
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="
            text-center
            lg:text-left
          "
        >

          {/* Badge */}

          <div
  className="
    inline-flex
    items-center
    gap-3
    mb-7
    text-xs
    sm:text-sm
    font-medium
  "
>
  {/* Left Line */}

  <span
    className="
      w-8
      sm:w-10
      h-px
      bg-cyan-400
    "
  />

  {/* Label */}

  <span
    className="
      uppercase
      tracking-[0.18em]
      text-cyan-400
      whitespace-nowrap
    "
  >
    Digital Product Studio
  </span>

  {/* Right Line */}

  <span
    className="
      w-8
      sm:w-10
      h-px
      bg-cyan-400
    "
  />
</div>


          {/* Heading */}

          <h1
            className="
              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-6xl
              xl:text-7xl
              font-bold
              leading-[1.05]
              tracking-tight
              text-white
              mb-6
            "
          >
            Building Modern{" "}

            <span
              className="
                bg-gradient-to-r
                from-cyan-400
                via-blue-400
                to-purple-500
                bg-clip-text
                text-transparent
              "
            >
              Web & Mobile
            </span>{" "}

            Experiences
          </h1>


          {/* Description */}

          <p
            className="
              text-gray-400
              text-base
              sm:text-lg
              leading-relaxed
              mb-8
              max-w-xl
              mx-auto
              lg:mx-0
            "
          >
            GenZTech Studios helps startups and businesses build
            scalable websites, AI-powered applications, and premium
            digital products with modern UI/UX.
          </p>


          {/* =========================
              BUTTONS
          ========================== */}

          <div
            className="
              flex
              flex-col
              sm:flex-row
              gap-3
              sm:gap-4
              justify-center
              lg:justify-start
            "
          >

            {/* Get Started → Contact */}

            <a
              href="#contact"
              className="
                w-full
                sm:w-auto
                px-7
                sm:px-8
                py-3.5
                sm:py-4
                rounded-full
                bg-gradient-to-r
                from-cyan-500
                to-purple-600
                text-white
                font-semibold
                shadow-lg
                shadow-cyan-500/20
                hover:shadow-cyan-500/40
                hover:scale-[1.04]
                active:scale-95
                transition-all
                duration-300
                text-center
              "
            >
              Get Started
            </a>


            {/* View Portfolio → Portfolio */}

            <a
              href="#portfolio"
              className="
                w-full
                sm:w-auto
                px-7
                sm:px-8
                py-3.5
                sm:py-4
                rounded-full
                border
                border-white/15
                bg-white/5
                text-gray-200
                backdrop-blur-sm
                hover:border-cyan-400/50
                hover:text-cyan-400
                hover:bg-cyan-500/5
                active:scale-95
                transition-all
                duration-300
                text-center
              "
            >
              View Portfolio
            </a>

          </div>


          {/* =========================
              TRUST POINTS
          ========================== */}

          <div
            className="
              mt-7
              flex
              flex-wrap
              items-center
              justify-center
              lg:justify-start
              gap-x-5
              gap-y-2
              text-xs
              sm:text-sm
              text-gray-500
            "
          >

            <span>✓ Responsive Design</span>

            <span>✓ Modern UI/UX</span>

            <span>✓ Scalable Solutions</span>

          </div>

        </motion.div>


        {/* =========================
            RIGHT SIDE
        ========================== */}

        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.1,
          }}
          className="
            relative
            w-full
            max-w-xl
            mx-auto
            mt-4
            lg:mt-0
            px-1
            sm:px-0
            pb-12
            sm:pb-8
          "
        >

          {/* Dashboard Glow */}

          <div
            className="
              absolute
              inset-10
              bg-cyan-500/10
              blur-[80px]
              rounded-full
              pointer-events-none
            "
          />


          {/* =========================
              OUTER DASHBOARD
          ========================== */}

          <div
            className="
              relative
              w-full
              bg-white/[0.03]
              border
              border-white/10
              rounded-3xl
              p-2
              sm:p-4
              backdrop-blur-xl
              shadow-[0_25px_80px_rgba(0,0,0,0.5)]
            "
          >

            {/* =========================
                DASHBOARD WINDOW
            ========================== */}

            <div
              className="
                bg-[#080d18]
                rounded-2xl
                p-3
                sm:p-5
                border
                border-white/[0.06]
                overflow-hidden
              "
            >

              {/* =========================
                  BROWSER HEADER
              ========================== */}

              <div
                className="
                  flex
                  items-center
                  justify-between
                  mb-5
                  sm:mb-6
                "
              >

                <div className="flex gap-1.5 sm:gap-2">

                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500" />

                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500" />

                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500" />

                </div>


                <div
                  className="
                    flex
                    items-center
                    gap-1.5
                    text-[9px]
                    sm:text-xs
                    text-gray-400
                    bg-white/5
                    border
                    border-white/5
                    px-2
                    sm:px-3
                    py-1
                    sm:py-1.5
                    rounded-lg
                  "
                >

                  <span
                    className="
                      w-1.5
                      h-1.5
                      sm:w-2
                      sm:h-2
                      bg-green-400
                      rounded-full
                      animate-pulse
                    "
                  />

                  Live Dashboard

                </div>

              </div>


              {/* =========================
                  DASHBOARD HEADER
              ========================== */}

              <div
                className="
                  flex
                  items-center
                  justify-between
                  mb-4
                  sm:mb-6
                "
              >

                <div>

                  <p className="text-gray-500 text-[9px] sm:text-xs mb-1">
                    Welcome back 👋
                  </p>

                  <h3
                    className="
                      text-white
                      text-sm
                      sm:text-xl
                      font-bold
                    "
                  >
                    Business Overview
                  </h3>

                </div>


                <div
                  className="
                    w-8
                    h-8
                    sm:w-10
                    sm:h-10
                    rounded-xl
                    bg-gradient-to-br
                    from-cyan-400
                    to-purple-600
                    flex
                    items-center
                    justify-center
                    text-white
                    font-bold
                    text-sm
                    sm:text-base
                    shadow-lg
                    shadow-purple-500/20
                  "
                >
                  G
                </div>

              </div>


              {/* =========================
                  STATS
              ========================== */}

              <div
                className="
                  grid
                  grid-cols-2
                  gap-2
                  sm:gap-3
                  mb-3
                  sm:mb-4
                "
              >

                {/* Revenue */}

                <div
                  className="
                    rounded-xl
                    p-2.5
                    sm:p-4
                    bg-gradient-to-br
                    from-cyan-500/10
                    to-white/[0.02]
                    border
                    border-cyan-500/10
                  "
                >

                  <div className="flex items-center justify-between">

                    <span className="text-gray-500 text-[9px] sm:text-xs">
                      Revenue
                    </span>

                    <span className="text-cyan-400 text-[9px] sm:text-xs">
                      ↗ 1%
                    </span>

                  </div>

                  <h4
                    className="
                      text-white
                      text-lg
                      sm:text-2xl
                      font-bold
                      mt-1.5
                      sm:mt-2
                    "
                  >
                    ₹1k📈
                  </h4>

                  <p className="text-gray-600 text-[8px] sm:text-[10px] mt-1">
                    This month
                  </p>

                </div>


                {/* Team Working */}

                <div
                  className="
                    rounded-xl
                    p-2.5
                    sm:p-4
                    bg-gradient-to-br
                    from-purple-500/10
                    to-white/[0.02]
                    border
                    border-purple-500/10
                  "
                >

                  <div className="flex items-center justify-between">

                    <span className="text-gray-500 text-[9px] sm:text-xs">
                      Team working
                    </span>

                    <span className="text-purple-400 text-[9px] sm:text-xs">
                      +2%
                    </span>

                  </div>

                  <h4
                    className="
                      text-white
                      text-lg
                      sm:text-2xl
                      font-bold
                      mt-1.5
                      sm:mt-2
                    "
                  >
                    16
                  </h4>

                  <p className="text-gray-600 text-[8px] sm:text-[10px] mt-1">
                    Active Members
                  </p>

                </div>

              </div>


              {/* =========================
                  ANALYTICS
              ========================== */}

              <div
                className="
                  rounded-xl
                  bg-white/[0.025]
                  border
                  border-white/[0.06]
                  p-3
                  sm:p-4
                  mb-3
                  sm:mb-4
                "
              >

                <div
                  className="
                    flex
                    items-center
                    justify-between
                    mb-3
                    sm:mb-4
                  "
                >

                  <div>

                    <p className="text-gray-500 text-[9px] sm:text-xs">
                      Performance
                    </p>

                    <h4 className="text-white font-semibold text-xs sm:text-sm">
                      Growth Analytics
                    </h4>

                  </div>

                  <span className="text-cyan-400 text-[9px] sm:text-xs">
                    +0.8%
                  </span>

                </div>


                {/* Graph */}

                <div
                  className="
                    flex
                    items-end
                    gap-1.5
                    sm:gap-2
                    h-16
                    sm:h-20
                  "
                >

                  <div className="flex-1 rounded-t-md bg-cyan-500/20 h-[30%]" />

                  <div className="flex-1 rounded-t-md bg-cyan-500/30 h-[45%]" />

                  <div className="flex-1 rounded-t-md bg-cyan-500/40 h-[38%]" />

                  <div className="flex-1 rounded-t-md bg-cyan-500/50 h-[60%]" />

                  <div className="flex-1 rounded-t-md bg-cyan-500/60 h-[55%]" />

                  <div className="flex-1 rounded-t-md bg-gradient-to-t from-cyan-500 to-purple-500 h-[85%]" />

                  <div className="flex-1 rounded-t-md bg-gradient-to-t from-cyan-500 to-purple-500 h-full" />

                </div>

              </div>


              {/* =========================
                  AI + SYSTEM
              ========================== */}

              <div className="grid grid-cols-2 gap-2 sm:gap-3">

                {/* AI Assistant */}

                <div
                  className="
                    rounded-xl
                    bg-white/[0.025]
                    border
                    border-white/[0.06]
                    p-2.5
                    sm:p-3
                  "
                >

                  <div className="flex items-center gap-2 mb-2 sm:mb-3">

                    <div
                      className="
                        w-6
                        h-6
                        sm:w-7
                        sm:h-7
                        rounded-lg
                        bg-purple-500/15
                        flex
                        items-center
                        justify-center
                        text-xs
                      "
                    >
                      🤖
                    </div>

                    <span className="text-gray-300 text-[9px] sm:text-xs font-medium">
                      AI Assistant
                    </span>

                  </div>

                  <p className="text-white text-sm sm:text-base font-semibold">
                    10
                  </p>

                  <p className="text-gray-600 text-[8px] sm:text-[10px]">
                    Tasks automated
                  </p>

                </div>


                {/* System */}

                <div
                  className="
                    rounded-xl
                    bg-white/[0.025]
                    border
                    border-white/[0.06]
                    p-2.5
                    sm:p-3
                  "
                >

                  <div className="flex items-center gap-2 mb-2 sm:mb-3">

                    <div
                      className="
                        w-6
                        h-6
                        sm:w-7
                        sm:h-7
                        rounded-lg
                        bg-green-500/15
                        flex
                        items-center
                        justify-center
                        text-xs
                      "
                    >
                      ⚡
                    </div>

                    <span className="text-gray-300 text-[9px] sm:text-xs font-medium">
                      System
                    </span>

                  </div>

                  <p className="text-green-400 text-sm sm:text-base font-semibold">
                    99.9%
                  </p>

                  <p className="text-gray-600 text-[8px] sm:text-[10px]">
                    Uptime
                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* =========================
              FLOATING TRUST CARD
          ========================== */}

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.8,
            }}
            className="
              absolute
              bottom-0
              left-4
              sm:-bottom-5
              sm:-left-8
              bg-slate-900/95
              border
              border-white/10
              rounded-2xl
              px-4
              sm:px-6
              py-3
              sm:py-4
              shadow-2xl
              shadow-black/40
              backdrop-blur-xl
              z-20
              max-w-[calc(100%-2rem)]
            "
          >

            <p className="text-gray-500 text-[10px] sm:text-sm">
              Trusted Modern Development Partner
            </p>

            <h3
              className="
                text-lg
                sm:text-2xl
                font-bold
                bg-gradient-to-r
                from-cyan-400
                to-purple-500
                bg-clip-text
                text-transparent
              "
            >
              100% Responsive
            </h3>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;