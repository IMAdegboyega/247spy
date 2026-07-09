
import React from 'react'

const PrivacyPolicy = () => {
  return (
    <div className="bg-secondary text-white border-b-2 border-secondary px-5 sm:px-10 md:px-20">

      {/* Header */}
      <section className="w-full py-24 space-y-10">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-3xl">
            <span className="font-semibold text-gray-300">Effective Date:</span> July 9, 2026
          </p>
          <br/>
          <p className="text-gray-400 text-lg leading-relaxed">
            247TechSpyware, a media company under TORTH ENTERPRISE LLC, respects your
            privacy and is committed to protecting your personal information.
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-14">

          {/* Information We Collect */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Information We Collect</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              We may collect information you provide when you contact us, subscribe to our
              newsletter, or submit comments. We also collect basic website data such as
              browser type, device information, pages visited, and cookies to help improve
              our website.
            </p>
          </div>

          {/* How We Use Your Information */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">How We Use Your Information</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-4">
              We use your information to:
            </p>

            <ul className="list-disc pl-6 text-gray-400 text-lg space-y-2">
              <li>Respond to your questions and requests.</li>
              <li>Send newsletters or updates if you choose to subscribe.</li>
              <li>Improve our website, content, and user experience.</li>
              <li>Monitor website performance and security.</li>
            </ul>
          </div>

          {/* Cookies */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Cookies</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Our website may use cookies to remember your preferences, understand how
              visitors use our site, and improve performance. You can disable cookies
              through your browser settings if you prefer.
            </p>
          </div>

          {/* Third-Party Services */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Third-Party Services</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              We may use trusted third-party services such as website analytics,
              advertising partners, email marketing providers, and embedded content.
              These services may collect information according to their own privacy
              policies.
            </p>
          </div>

          {/* Data Protection */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Data Protection</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              We take reasonable steps to protect the information we collect from
              unauthorized access, loss, misuse, or disclosure.
            </p>
          </div>

          {/* Your Choices */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Your Choices</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              You may unsubscribe from our emails at any time using the unsubscribe link
              included in our communications. You may also contact us to request updates
              or deletion of any personal information you have shared with us, where
              applicable.
            </p>
          </div>

          {/* Changes to This Policy */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Changes to This Policy</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              We may update this Privacy Policy from time to time. Any changes will be
              posted on this page with the updated effective date.
            </p>
          </div>

          {/* Contact Us */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Contact Us</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us
              through the contact information provided on our website.
            </p>
          </div>

        </div>
      </section>

    </div>
  )
}

export default PrivacyPolicy
