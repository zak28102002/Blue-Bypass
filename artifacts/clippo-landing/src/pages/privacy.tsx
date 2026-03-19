import newLogoPath from "/clipo-logo-new.png";

const sections = [
  {
    number: "1",
    title: "Information We Collect",
    content: (
      <>
        <p className="text-gray-500 mb-4">We may collect the following types of information.</p>
        <h4 className="font-semibold text-gray-800 mb-2">Account Information</h4>
        <p className="text-gray-500 mb-3">When you create an account, we may collect:</p>
        <ul className="list-disc list-inside text-gray-500 space-y-1 mb-4 ml-2">
          <li>Email address</li>
          <li>Name or username</li>
          <li>Authentication identifiers from Apple or Google sign-in</li>
        </ul>
        <p className="text-gray-500 mb-4">This information allows us to create and maintain your account.</p>
        <h4 className="font-semibold text-gray-800 mb-2">User Content</h4>
        <p className="text-gray-500 mb-3">When using Clipo, you may provide:</p>
        <ul className="list-disc list-inside text-gray-500 space-y-1 mb-4 ml-2">
          <li>Video links (YouTube, TikTok, Instagram, etc.)</li>
          <li>Uploaded video files</li>
          <li>Generated transcripts</li>
          <li>Generated notes, summaries, flashcards, or action plans</li>
        </ul>
        <p className="text-gray-500 mb-4">This content is stored to provide the service and allow you to access your notes later.</p>
        <h4 className="font-semibold text-gray-800 mb-2">Usage Data</h4>
        <p className="text-gray-500 mb-3">We may automatically collect information such as:</p>
        <ul className="list-disc list-inside text-gray-500 space-y-1 mb-4 ml-2">
          <li>Device type</li>
          <li>Operating system version</li>
          <li>App usage interactions</li>
          <li>Error logs and crash data</li>
          <li>IP address (used for security and fraud prevention)</li>
        </ul>
        <h4 className="font-semibold text-gray-800 mb-2">Subscription Information</h4>
        <p className="text-gray-500">If you purchase a subscription, payments are processed by Apple through App Store In-App Purchases. We do not store your payment information.</p>
      </>
    ),
  },
  {
    number: "2",
    title: "How We Use Your Information",
    content: (
      <>
        <p className="text-gray-500 mb-3">We use collected information to:</p>
        <ul className="list-disc list-inside text-gray-500 space-y-1 ml-2">
          <li>Provide and maintain the Clipo service</li>
          <li>Process videos and generate transcripts, summaries, and notes</li>
          <li>Store and organize your saved content</li>
          <li>Improve app performance and features</li>
          <li>Provide customer support</li>
          <li>Prevent fraud and misuse</li>
          <li>Communicate important service updates</li>
        </ul>
      </>
    ),
  },
  {
    number: "3",
    title: "AI and Processing Services",
    content: (
      <>
        <p className="text-gray-500 mb-4">Clipo uses third-party artificial intelligence and transcription services to process content.</p>
        <p className="text-gray-500 mb-3">These providers may include:</p>
        <ul className="list-disc list-inside text-gray-500 space-y-1 mb-4 ml-2">
          <li>AI language processing services</li>
          <li>Speech-to-text transcription services</li>
          <li>Cloud storage providers</li>
        </ul>
        <p className="text-gray-500 mb-2">Your video transcripts or text content may be securely transmitted to these providers for processing.</p>
        <p className="text-gray-500">We only share the data necessary to perform these functions.</p>
      </>
    ),
  },
  {
    number: "4",
    title: "Data Storage and Security",
    content: (
      <>
        <p className="text-gray-500 mb-4">We implement reasonable security measures to protect your information.</p>
        <p className="text-gray-500 mb-3">These include:</p>
        <ul className="list-disc list-inside text-gray-500 space-y-1 mb-4 ml-2">
          <li>Encrypted HTTPS connections</li>
          <li>Secure cloud infrastructure</li>
          <li>Restricted access to sensitive systems</li>
        </ul>
        <p className="text-gray-500">While we take reasonable precautions, no system is completely secure.</p>
      </>
    ),
  },
  {
    number: "5",
    title: "Data Retention",
    content: (
      <>
        <p className="text-gray-500 mb-4">We retain user data for as long as necessary to provide the Service.</p>
        <p className="text-gray-500 mb-3">If you delete notes or videos within the app:</p>
        <ul className="list-disc list-inside text-gray-500 space-y-1 mb-4 ml-2">
          <li>The data will be removed from active systems</li>
          <li>Backup copies may remain temporarily</li>
        </ul>
        <p className="text-gray-500">If you delete your account, we will remove associated personal data within a reasonable timeframe.</p>
      </>
    ),
  },
  {
    number: "6",
    title: "Your Privacy Rights",
    content: (
      <>
        <p className="text-gray-500 mb-3">Depending on your location, you may have the right to:</p>
        <ul className="list-disc list-inside text-gray-500 space-y-1 mb-4 ml-2">
          <li>Access your personal information</li>
          <li>Correct inaccurate information</li>
          <li>Request deletion of your data</li>
          <li>Restrict certain data processing</li>
        </ul>
        <p className="text-gray-500">You can request this by contacting us at the email listed below.</p>
      </>
    ),
  },
  {
    number: "7",
    title: "Children's Privacy",
    content: (
      <>
        <p className="text-gray-500 mb-3">Clipo is not intended for children under the age of 13.</p>
        <p className="text-gray-500">We do not knowingly collect personal information from children under 13. If we become aware that such data has been collected, it will be deleted.</p>
      </>
    ),
  },
  {
    number: "8",
    title: "Third-Party Links",
    content: (
      <>
        <p className="text-gray-500 mb-3">Clipo may allow users to import content from third-party platforms such as YouTube, TikTok, or Instagram.</p>
        <p className="text-gray-500 mb-3">We are not responsible for the privacy practices of these platforms.</p>
        <p className="text-gray-500">We encourage users to review their respective privacy policies.</p>
      </>
    ),
  },
  {
    number: "9",
    title: "Changes to This Privacy Policy",
    content: (
      <>
        <p className="text-gray-500 mb-3">We may update this Privacy Policy periodically.</p>
        <p className="text-gray-500 mb-3">When changes occur, we will update the "Last updated" date.</p>
        <p className="text-gray-500">Continued use of the Service after changes constitutes acceptance of the revised policy.</p>
      </>
    ),
  },
  {
    number: "10",
    title: "Contact Information",
    content: (
      <>
        <p className="text-gray-500 mb-3">If you have any questions about this Privacy Policy, you may contact us:</p>
        <a
          href="mailto:cliposupp@gmail.com"
          className="font-semibold hover:underline"
          style={{ color: "#2e5bff" }}
        >
          cliposupp@gmail.com
        </a>
      </>
    ),
  },
];

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 py-4">
        <div className="max-w-3xl mx-auto px-6 flex items-center gap-2.5">
          <a href="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
            <img src={newLogoPath} alt="Clipo" className="h-8 w-8 object-contain rounded-xl" />
            <span className="font-extrabold text-gray-900 tracking-tight">Clipo</span>
          </a>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-6 py-16">
        <div className="mb-12">
          <p
            className="text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: "#2e5bff", letterSpacing: "0.15em" }}
          >
            Legal
          </p>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-gray-400 text-sm">
            Last updated: March 2025 &nbsp;·&nbsp; Clipo App
          </p>
        </div>

        <div
          className="rounded-2xl p-6 mb-10 text-sm leading-relaxed"
          style={{ background: "rgba(46,91,255,0.04)", border: "1px solid rgba(46,91,255,0.1)" }}
        >
          <p className="text-gray-600">
            Clipo ("we", "our", or "us") operates the Clipo mobile application and related services (the "Service"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our application. By using Clipo, you agree to the collection and use of information in accordance with this policy.
          </p>
        </div>

        <div className="space-y-10">
          {sections.map((section) => (
            <div key={section.number}>
              <div className="flex items-baseline gap-3 mb-4">
                <span
                  className="text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-white"
                  style={{ background: "#2e5bff", fontSize: "10px" }}
                >
                  {section.number}
                </span>
                <h2 className="text-lg font-bold text-gray-900">{section.title}</h2>
              </div>
              <div className="ml-9 text-sm leading-relaxed">{section.content}</div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 mt-8">
        <div className="max-w-3xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} Clipo. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="/privacy" className="text-sm text-[#2e5bff]">Privacy</a>
            <a href="/terms" className="text-sm text-gray-400 hover:text-[#2e5bff] transition-colors">Terms</a>
            <a href="mailto:cliposupp@gmail.com" className="text-sm text-gray-400 hover:text-[#2e5bff] transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
