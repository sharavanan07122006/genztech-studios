import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

function Privacy() {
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

        <h1 className="text-3xl sm:text-5xl font-bold mb-4">Privacy Policy</h1>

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
              Welcome to GenZTech Studios, an engineering student technology
              team. We respect your privacy and are committed to protecting any
              personal information you share when you browse our portfolio,
              reach out for project collaborations, or contact our team.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              2. Information We Collect
            </h2>

            <p className="mb-3">
              When you contact GenZTech Studios through our website or social
              channels, we may collect basic information you voluntarily share,
              such as:
            </p>

            <ul className="list-disc pl-6 space-y-2">
              <li>Your name</li>
              <li>Email address</li>
              <li>Phone or WhatsApp number (optional)</li>
              <li>Institution, organization, or team name (if shared)</li>
              <li>Collaboration ideas, event details, or technical inquiries</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              3. How We Use Your Information
            </h2>

            <p className="mb-3">
              We use the information you submit solely to:
            </p>

            <ul className="list-disc pl-6 space-y-2">
              <li>Respond to your messages and technical questions</li>
              <li>Coordinate student project collaborations or hackathons</li>
              <li>Communicate with you via email or WhatsApp</li>
              <li>Improve our portfolio website and learning initiatives</li>
            </ul>

            <p className="mt-4">
              We never sell, rent, or trade your personal information to third
              parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              4. Contact Form &amp; Web3Forms
            </h2>

            <p>
              Our contact section uses Web3Forms to deliver form submissions
              securely to our team email. When you submit a message, the details
              you enter are processed through Web3Forms solely for message
              delivery.
            </p>

            <p className="mt-4">
              Please do not submit passwords, financial details, government ID
              numbers, or sensitive personal data through the contact form.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              5. WhatsApp Communication
            </h2>

            <p>
              If you choose to reach out via our direct WhatsApp link, your
              conversation takes place on WhatsApp&apos;s platform and is also
              governed by WhatsApp&apos;s own privacy policy and terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              6. Third-Party Services &amp; External Links
            </h2>

            <p className="mb-3">
              Our website relies on trusted third-party tools and links to
              external platforms, including:
            </p>

            <ul className="list-disc pl-6 space-y-2">
              <li>Web3Forms (contact form delivery)</li>
              <li>Netlify (website hosting and deployment)</li>
              <li>GitHub &amp; LinkedIn (team member and project links)</li>
              <li>WhatsApp (direct messaging)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              7. Data Security &amp; Retention
            </h2>

            <p>
              We take reasonable care to keep messages and contact information
              secure and retain inquiries only as long as necessary to follow up
              on your communication or collaboration. However, no method of
              internet transmission is 100% immune to security risks.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              8. Your Rights
            </h2>

            <p className="mb-3">
              You may contact us at any time to request:
            </p>

            <ul className="list-disc pl-6 space-y-2">
              <li>Access to the contact details you submitted to us</li>
              <li>Correction of inaccurate information</li>
              <li>Deletion of your previous inquiry messages</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              9. Updates to This Policy
            </h2>

            <p>
              We may update this Privacy Policy as our team portfolio and
              projects evolve. Any updates will be published on this page with a
              revised Last Updated date.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              10. Contact Us
            </h2>

            <p>
              For any privacy-related questions, reach out to our team at:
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

export default Privacy;