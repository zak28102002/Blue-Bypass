import newLogoPath from "/clipo-logo-new.png";

const sections = [
  {
    number: "1",
    title: "Use of the Service",
    content: (
      <>
        <p className="text-gray-500 mb-3">Clipo allows users to convert video content into transcripts, summaries, notes, flashcards, and other AI-generated outputs.</p>
        <p className="text-gray-500">You agree to use the service only for lawful purposes and in accordance with these Terms.</p>
      </>
    ),
  },
  {
    number: "2",
    title: "User Accounts",
    content: (
      <>
        <p className="text-gray-500 mb-3">To access certain features, you must create an account.</p>
        <p className="text-gray-500 mb-3">You agree to:</p>
        <ul className="list-disc list-inside text-gray-500 space-y-1 mb-4 ml-2">
          <li>Provide accurate information</li>
          <li>Maintain the security of your account</li>
          <li>Be responsible for all activities under your account</li>
        </ul>
        <p className="text-gray-500">We reserve the right to suspend or terminate accounts that violate these Terms.</p>
      </>
    ),
  },
  {
    number: "3",
    title: "User Content",
    content: (
      <>
        <p className="text-gray-500 mb-3">You retain ownership of content you submit to Clipo, including:</p>
        <ul className="list-disc list-inside text-gray-500 space-y-1 mb-4 ml-2">
          <li>Uploaded videos</li>
          <li>Video links</li>
          <li>Generated notes</li>
        </ul>
        <p className="text-gray-500">By submitting content, you grant Clipo a limited license to process, store, and display that content solely to provide the Service.</p>
      </>
    ),
  },
  {
    number: "4",
    title: "AI Generated Content",
    content: (
      <>
        <p className="text-gray-500 mb-3">Clipo uses artificial intelligence to generate transcripts, summaries, notes, flashcards, and other outputs.</p>
        <p className="text-gray-500 mb-3">These outputs may contain inaccuracies.</p>
        <p className="text-gray-500 mb-3">Clipo does not guarantee the accuracy or completeness of AI-generated results.</p>
        <p className="text-gray-500">Users should independently verify important information.</p>
      </>
    ),
  },
  {
    number: "5",
    title: "Subscriptions and Payments",
    content: (
      <>
        <p className="text-gray-500 mb-3">Certain features of Clipo require a paid subscription.</p>
        <p className="text-gray-500 mb-3">Subscriptions may include:</p>
        <ul className="list-disc list-inside text-gray-500 space-y-1 mb-4 ml-2">
          <li>Weekly plans</li>
          <li>Annual plans</li>
          <li>Free trial periods</li>
        </ul>
        <p className="text-gray-500 mb-3">Payments are processed through Apple's App Store.</p>
        <p className="text-gray-500 mb-3">Subscriptions automatically renew unless canceled at least 24 hours before the end of the billing period.</p>
        <p className="text-gray-500">You can manage or cancel subscriptions through your Apple account settings.</p>
      </>
    ),
  },
  {
    number: "6",
    title: "Free Plan Limitations",
    content: (
      <>
        <p className="text-gray-500 mb-3">Free users may have limitations including:</p>
        <ul className="list-disc list-inside text-gray-500 space-y-1 mb-4 ml-2">
          <li>Daily video import limits</li>
          <li>Maximum saved notes</li>
          <li>Restricted AI usage</li>
        </ul>
        <p className="text-gray-500">These limitations may change at any time.</p>
      </>
    ),
  },
  {
    number: "7",
    title: "Acceptable Use",
    content: (
      <>
        <p className="text-gray-500 mb-3">You agree not to:</p>
        <ul className="list-disc list-inside text-gray-500 space-y-1 mb-4 ml-2">
          <li>Use Clipo for illegal purposes</li>
          <li>Upload copyrighted content you do not have permission to use</li>
          <li>Attempt to reverse engineer the service</li>
          <li>Interfere with platform security</li>
        </ul>
        <p className="text-gray-500">Violations may result in account suspension.</p>
      </>
    ),
  },
  {
    number: "8",
    title: "Intellectual Property",
    content: (
      <>
        <p className="text-gray-500 mb-3">All software, design, branding, and technology related to Clipo remain the property of the service owners.</p>
        <p className="text-gray-500">You may not copy, distribute, or reproduce any part of the service without permission.</p>
      </>
    ),
  },
  {
    number: "9",
    title: "Limitation of Liability",
    content: (
      <>
        <p className="text-gray-500 mb-3">To the maximum extent permitted by law, Clipo shall not be liable for:</p>
        <ul className="list-disc list-inside text-gray-500 space-y-1 mb-4 ml-2">
          <li>Any indirect or consequential damages</li>
          <li>Loss of data</li>
          <li>Errors in AI generated summaries or notes</li>
        </ul>
        <p className="text-gray-500">Use of the Service is at your own risk.</p>
      </>
    ),
  },
  {
    number: "10",
    title: "Termination",
    content: (
      <>
        <p className="text-gray-500 mb-3">We reserve the right to suspend or terminate access to the Service if these Terms are violated.</p>
        <p className="text-gray-500">Users may delete their account at any time.</p>
      </>
    ),
  },
  {
    number: "11",
    title: "Changes to the Terms",
    content: (
      <>
        <p className="text-gray-500 mb-3">We may update these Terms periodically.</p>
        <p className="text-gray-500 mb-3">Changes will take effect once posted.</p>
        <p className="text-gray-500">Continued use of the Service after updates constitutes acceptance of the new Terms.</p>
      </>
    ),
  },
  {
    number: "12",
    title: "Governing Law",
    content: (
      <p className="text-gray-500">These Terms are governed by the laws of the applicable jurisdiction where the service operator resides.</p>
    ),
  },
  {
    number: "13",
    title: "Contact",
    content: (
      <>
        <p className="text-gray-500 mb-3">For questions about these Terms:</p>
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

export default function Terms() {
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
            Terms of Service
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
            These Terms of Service ("Terms") govern your use of the Clipo application and services. By accessing or using Clipo, you agree to be bound by these Terms.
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
            <a href="/privacy" className="text-sm text-gray-400 hover:text-[#2e5bff] transition-colors">Privacy</a>
            <a href="/terms" className="text-sm text-[#2e5bff]">Terms</a>
            <a href="mailto:cliposupp@gmail.com" className="text-sm text-gray-400 hover:text-[#2e5bff] transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
