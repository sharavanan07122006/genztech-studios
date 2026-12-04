import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

function Terms() {
  return (
    <div className="min-h-screen bg-[#050A1B] text-white px-5 sm:px-8 py-20 sm:py-24">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 mb-8 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <FaArrowLeft aria-hidden="true" />
          Back to GenZTech Studios
        </Link>

        <h1 className="text-3xl sm:text-5xl font-bold mb-4">
          Terms &amp; Conditions
        </h1>

        <p className="text-gray-400 text-sm sm:text-base mb-12">
          Effective Date: November 30, 2026
          <br />
          Last Updated: November 30, 2026
        </p>

        <div className="space-y-10 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              1. Introduction
            </h2>
            <p>
              Welcome to GenZTech Studios. By accessing or browsing this
              website, you agree to comply with these Terms &amp; Conditions. If
              you do not agree with any part of these terms, please discontinue
              using the website.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              2. Purpose of This Website
            </h2>

            <p className="mb-3">
              GenZTech Studios is an engineering student technology team
              portfolio designed to showcase:
            </p>

            <ul className="list-disc pl-6 space-y-2">
              <li>Our team members, technical skills, and roles</li>
              <li>Collaborative software, AI, data, and design projects</li>
              <li>Individual member contributions to team builds</li>
              <li>
                Learning activities, workshops, hackathons, and technical
                milestones
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              3. Accuracy of Information
            </h2>

            <p>
              We strive to keep project descriptions, team roles, skills, and
              repository links accurate and current. Because our members are
              continuously learning and iterating on projects, content on this
              website may be updated or refined at any time without prior
              notice.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              4. Project Collaborations
            </h2>

            <p>
              Submitting a message through our contact form or WhatsApp
              initiates a discussion and does not by itself create a binding
              contract or obligation. Any collaborative project, hackathon
              partnership, or technical build will be mutually agreed upon by
              the participants involved.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              5. Intellectual Property
            </h2>

            <p>
              The GenZTech Studios name, logo, original project write-ups, and
              custom website design belong to the GenZTech Studios team.
              Open-source libraries, frameworks, and third-party icons remain
              subject to their respective licenses.
            </p>

            <p className="mt-4">
              For individual projects linked on GitHub, please check each
              repository&apos;s specific license before reusing or redistributing
              source code.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              6. Third-Party Platforms
            </h2>

            <p>
              This website links to external services such as GitHub, LinkedIn,
              WhatsApp, and live project demos. GenZTech Studios is not
              responsible for the availability, content, or policies of external
              websites outside our control.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              7. Acceptable Use
            </h2>

            <p className="mb-3">
              When using our website, you agree not to:
            </p>

            <ul className="list-disc pl-6 space-y-2">
              <li>Attempt unauthorized access to admin routes or systems</li>
              <li>Submit spam, automated abuse, or malicious payloads</li>
              <li>Misrepresent GenZTech Studios or our team members</li>
              <li>Disrupt the normal operation or security of the website</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              8. Limitation of Liability
            </h2>

            <p>
              All projects, prototypes, and technical information on this
              portfolio are presented for educational, demonstration, and
              collaboration purposes. To the fullest extent permitted by law,
              GenZTech Studios is not liable for any indirect or consequential
              damages arising from the use of this website.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              9. Governing Law
            </h2>

            <p>
              These Terms &amp; Conditions are governed by and construed in
              accordance with the laws of India.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              10. Contact Us
            </h2>

            <p>
              If you have questions regarding these Terms &amp; Conditions,
              please contact:
            </p>

            <p className="mt-4 text-white">
              <strong>GenZTech Studios</strong>
              <br />
              Kongunadu College of Engineering &amp; Technology, Trichy
              <br />
              Email: genztechstudios028@gmail.com
              <br />
              WhatsApp: +91 73391 72590
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Terms;