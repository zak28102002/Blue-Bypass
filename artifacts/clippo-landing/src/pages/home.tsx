import { useEffect, useRef, useState } from "react";
import logoPath from "/clippo-logo.png";
import screenHome from "/screen-home.png";
import screenMascot from "/screen-mascot.png";
import screenNotes from "/screen-notes.png";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={logoPath} alt="Clippo" className="h-8 w-8 object-contain" />
          <span className="font-bold text-xl text-gray-900" data-testid="nav-logo-text">
            Clippo
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a
            href="#features"
            className="text-sm font-medium text-gray-600 hover:text-[#2e5bff] transition-colors"
            data-testid="nav-features"
          >
            Features
          </a>
          <a
            href="#ai"
            className="text-sm font-medium text-gray-600 hover:text-[#2e5bff] transition-colors"
            data-testid="nav-ai"
          >
            Clipo AI
          </a>
          <a
            href="#download"
            className="text-sm font-medium text-gray-600 hover:text-[#2e5bff] transition-colors"
            data-testid="nav-download-link"
          >
            Download
          </a>
        </div>

        <a
          href="#download"
          className="px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:scale-105 active:scale-95"
          style={{ background: "linear-gradient(135deg, #2e5bff 0%, #5b7fff 100%)" }}
          data-testid="nav-cta"
        >
          Download App
        </a>
      </div>
    </nav>
  );
}

function PhoneMockup({
  screenshot,
  className,
  style,
}: {
  screenshot: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`relative ${className}`} style={style}>
      <div
        className="relative rounded-[2.5rem] overflow-hidden shadow-2xl"
        style={{
          width: "220px",
          height: "470px",
          background: "#1a1a2e",
          border: "6px solid #2a2a3e",
          boxShadow: "0 40px 80px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(255,255,255,0.08)",
        }}
      >
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 z-10 mt-2"
          style={{
            width: "80px",
            height: "20px",
            background: "#0f0f1a",
            borderRadius: "0 0 14px 14px",
          }}
        />
        <img
          src={screenshot}
          alt="Clippo app screen"
          className="w-full h-full object-cover object-top"
        />
        <div
          className="absolute bottom-1 left-1/2 -translate-x-1/2"
          style={{
            width: "100px",
            height: "4px",
            background: "rgba(255,255,255,0.3)",
            borderRadius: "2px",
          }}
        />
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div
        className="animate-blob absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #2e5bff, #7c3aed)" }}
      />
      <div
        className="animate-blob-delayed absolute top-1/2 -right-48 w-[500px] h-[500px] rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #2e5bff, #4facfe)" }}
      />
      <div
        className="animate-blob-delayed-2 absolute bottom-0 left-1/4 w-64 h-64 rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #7c3aed, #2e5bff)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
              style={{
                background: "rgba(46, 91, 255, 0.08)",
                border: "1px solid rgba(46, 91, 255, 0.2)",
                color: "#2e5bff",
              }}
              data-testid="hero-badge"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#2e5bff] animate-pulse" />
              Turn content into knowledge
            </div>

            <div className="space-y-4">
              <h1
                className="text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900 tracking-tight"
                data-testid="hero-headline"
              >
                Stop saving content
                <br />
                <span className="gradient-text">you never use</span>
              </h1>
              <p
                className="text-lg text-gray-500 leading-relaxed max-w-lg"
                data-testid="hero-subheadline"
              >
                Clippo turns videos into clear notes, key ideas, and actions — instantly.
              </p>
              <p className="text-sm text-gray-400 italic">
                From scroll → to knowledge → to action
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#download"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold text-sm transition-all duration-200 hover:opacity-90 hover:scale-105 active:scale-95 shadow-lg"
                style={{ background: "linear-gradient(135deg, #2e5bff 0%, #5b7fff 100%)" }}
                data-testid="hero-cta-primary"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                Download App
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  background: "white",
                  border: "1.5px solid rgba(46, 91, 255, 0.25)",
                  color: "#2e5bff",
                  boxShadow: "0 2px 8px rgba(46, 91, 255, 0.08)",
                }}
                data-testid="hero-cta-secondary"
              >
                See how it works
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <p
              className="text-xs text-gray-400 flex items-center gap-2"
              data-testid="hero-social-proof"
            >
              <span className="flex -space-x-2">
                {["#6b83ff","#2e5bff","#1a45e0"].map((c, i) => (
                  <span
                    key={i}
                    className="w-6 h-6 rounded-full border-2 border-white"
                    style={{ background: c }}
                  />
                ))}
              </span>
              Trusted by early users &bull; Built for focus
            </p>
          </div>

          <div className="relative flex justify-center items-center h-[540px]">
            <div
              className="absolute inset-0 rounded-full blur-3xl opacity-30"
              style={{
                background: "radial-gradient(ellipse, #2e5bff 0%, rgba(46,91,255,0) 70%)",
              }}
            />
            <div className="relative flex items-end justify-center gap-4">
              <div className="animate-float-delayed" style={{ marginBottom: "-20px" }}>
                <PhoneMockup
                  screenshot={screenMascot}
                  className="phone-left opacity-90"
                  style={{ transform: "perspective(1000px) rotateY(18deg) rotateX(3deg) translateY(30px) scale(0.88)" }}
                />
              </div>
              <div className="animate-float" style={{ zIndex: 10 }}>
                <PhoneMockup
                  screenshot={screenHome}
                  className="phone-center"
                  style={{
                    transform: "perspective(1000px) rotateY(0deg) scale(1)",
                    filter: "drop-shadow(0 40px 60px rgba(46,91,255,0.3))",
                  }}
                />
              </div>
              <div className="animate-float-delayed-2" style={{ marginBottom: "-20px" }}>
                <PhoneMockup
                  screenshot={screenNotes}
                  className="phone-right opacity-90"
                  style={{ transform: "perspective(1000px) rotateY(-18deg) rotateX(3deg) translateY(30px) scale(0.88)" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #2e5bff 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
          style={{
            background: "rgba(239, 68, 68, 0.07)",
            border: "1px solid rgba(239, 68, 68, 0.15)",
            color: "#dc2626",
          }}
        >
          The problem
        </div>
        <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
          You save it.{" "}
          <span className="text-gray-400">You forget it.</span>
        </h2>
        <p className="text-lg text-gray-500 max-w-xl mx-auto mb-16">
          Most content gets lost after you watch it. No structure, no action, no memory.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <div className="flex flex-col items-center gap-4">
            <div className="flex gap-4">
              {[
                { name: "YouTube", color: "#ff0000", icon: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
                { name: "TikTok", color: "#000000", icon: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" },
              ].map((s) => (
                <div
                  key={s.name}
                  className="w-16 h-16 rounded-2xl flex items-center justify-center opacity-25 blur-[1px]"
                  style={{ background: `${s.color}10`, border: `1px solid ${s.color}20` }}
                >
                  <svg className="w-8 h-8" fill={s.color} viewBox="0 0 24 24">
                    <path d={s.icon} />
                  </svg>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-400 font-medium">Hours of content watched...</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-0.5 bg-gray-200" />
            <div
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #2e5bff, #7c3aed)" }}
            >
              Clippo
            </div>
            <div className="w-12 h-0.5 bg-gray-200" />
          </div>

          <div className="glass-blue rounded-2xl p-5 text-left max-w-xs">
            <p className="text-xs font-semibold text-[#2e5bff] mb-2">Key Takeaways</p>
            <div className="space-y-2">
              {["Main idea captured", "Action steps listed", "Saved to your library"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-gray-700">
                  <div className="w-4 h-4 rounded-full bg-[#2e5bff] flex items-center justify-center flex-shrink-0">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SolutionSection() {
  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="#2e5bff" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      title: "Instant Notes",
      description: "Turn any video into structured notes in seconds. No more rewatching.",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="#2e5bff" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Key Takeaways",
      description: "See only what matters, instantly. Cut through noise, keep the signal.",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="#2e5bff" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      title: "Take Action",
      description: "Turn ideas into clear steps. Go from watching to doing, every time.",
    },
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: "linear-gradient(180deg, rgba(46,91,255,0.03) 0%, rgba(124,58,237,0.03) 100%)",
        }}
      />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{
              background: "rgba(46, 91, 255, 0.07)",
              border: "1px solid rgba(46, 91, 255, 0.15)",
              color: "#2e5bff",
            }}
          >
            The solution
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            Now it becomes{" "}
            <span className="gradient-text">useful</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="group relative p-7 rounded-3xl bg-white border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
              style={{
                boxShadow: "0 4px 20px rgba(46,91,255,0.06)",
                animationDelay: `${i * 0.1}s`,
              }}
              data-testid={`feature-card-${i}`}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: "rgba(46, 91, 255, 0.08)" }}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              <div
                className="absolute bottom-0 left-0 right-0 h-1 rounded-b-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(90deg, #2e5bff, #7c3aed)" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AiSection() {
  return (
    <section id="ai" className="py-24 relative overflow-hidden">
      <div
        className="animate-blob-delayed absolute -right-48 top-0 w-96 h-96 rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #7c3aed, #2e5bff)" }}
      />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
                style={{
                  background: "rgba(46, 91, 255, 0.07)",
                  border: "1px solid rgba(46, 91, 255, 0.15)",
                  color: "#2e5bff",
                }}
              >
                AI-powered
              </div>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-5">
                Meet{" "}
                <span className="gradient-text">Clipo</span>
              </h2>
              <p className="text-lg text-gray-500 leading-relaxed">
                Ask anything about your saved notes. Get clarity, summaries, and answers instantly.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Notes summarized", value: "In seconds" },
                { label: "Questions answered", value: "Instantly" },
                { label: "Ideas organized", value: "Automatically" },
                { label: "Time saved", value: "Hours/week" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-2xl"
                  style={{ background: "rgba(46, 91, 255, 0.04)", border: "1px solid rgba(46,91,255,0.1)" }}
                >
                  <p className="text-lg font-bold text-[#2e5bff]">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div
              className="absolute inset-0 rounded-3xl blur-2xl opacity-20"
              style={{ background: "radial-gradient(circle, #2e5bff, transparent)" }}
            />
            <div
              className="relative rounded-3xl p-6 space-y-4"
              style={{
                background: "white",
                border: "1px solid rgba(46,91,255,0.1)",
                boxShadow: "0 20px 60px rgba(46,91,255,0.12)",
              }}
              data-testid="ai-chat-preview"
            >
              <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #2e5bff, #7c3aed)" }}
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Clipo AI</p>
                  <p className="text-xs text-[#2e5bff]">Online</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-end">
                  <div
                    className="px-4 py-2.5 rounded-2xl rounded-tr-sm text-sm text-white max-w-[70%]"
                    style={{ background: "linear-gradient(135deg, #2e5bff, #5b7fff)" }}
                    data-testid="ai-user-bubble"
                  >
                    Summarize my notes from today
                  </div>
                </div>

                <div className="flex justify-start">
                  <div
                    className="px-4 py-3 rounded-2xl rounded-tl-sm text-sm text-gray-800 max-w-[80%] space-y-2"
                    style={{ background: "rgba(46,91,255,0.06)", border: "1px solid rgba(46,91,255,0.1)" }}
                    data-testid="ai-response-bubble"
                  >
                    <p className="font-semibold text-[#2e5bff]">Here are your key insights:</p>
                    <ul className="space-y-1.5 text-gray-600">
                      {[
                        "Focus on compounding knowledge daily",
                        "Systems beat motivation long-term",
                        "3 action steps identified",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <span className="text-[#2e5bff] mt-0.5">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div
                    className="px-4 py-2.5 rounded-2xl rounded-tr-sm text-sm text-white max-w-[70%]"
                    style={{ background: "linear-gradient(135deg, #2e5bff, #5b7fff)" }}
                  >
                    What action steps?
                  </div>
                </div>

                <div className="flex justify-start">
                  <div
                    className="px-4 py-3 rounded-2xl rounded-tl-sm text-sm text-gray-600 max-w-[80%]"
                    style={{ background: "rgba(46,91,255,0.06)", border: "1px solid rgba(46,91,255,0.1)" }}
                  >
                    1. Block 30 min daily for review
                    <br />
                    2. Link new notes to existing ones
                    <br />
                    3. Share one idea per week
                  </div>
                </div>
              </div>

              <div
                className="flex items-center gap-3 pt-2 border-t border-gray-100"
              >
                <div
                  className="flex-1 px-4 py-2.5 rounded-full text-sm text-gray-400"
                  style={{ background: "rgba(0,0,0,0.03)", border: "1px solid rgba(0,0,0,0.06)" }}
                >
                  Ask Clipo anything...
                </div>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #2e5bff, #7c3aed)" }}
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ValueSection() {
  const benefits = [
    {
      title: "Save time",
      description: "Cut hours of rewatching into minutes of structured notes",
      progress: 85,
      color: "#2e5bff",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Remember more",
      description: "Structured notes boost retention by over 70% vs passive watching",
      progress: 70,
      color: "#4a6fff",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
    {
      title: "Take action faster",
      description: "Clear next steps make it easy to apply what you learned immediately",
      progress: 92,
      color: "#1e46e8",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{
              background: "rgba(46, 91, 255, 0.07)",
              border: "1px solid rgba(46, 91, 255, 0.15)",
              color: "#2e5bff",
            }}
          >
            Why Clippo
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            Built to make you{" "}
            <span className="gradient-text">smarter</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <BenefitCard key={benefit.title} benefit={benefit} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitCard({
  benefit,
  index,
}: {
  benefit: { title: string; description: string; progress: number; color: string; icon: React.ReactNode };
  index: number;
}) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), index * 150);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className="p-7 rounded-3xl bg-white border border-gray-100 group hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
      style={{ boxShadow: "0 4px 20px rgba(46,91,255,0.06)" }}
      data-testid={`benefit-card-${index}`}
    >
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
        style={{ background: `${benefit.color}12`, color: benefit.color }}
      >
        {benefit.icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed mb-5">{benefit.description}</p>

      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-gray-400">Impact</span>
          <span className="font-semibold" style={{ color: benefit.color }}>
            {benefit.progress}%
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{
              width: animated ? `${benefit.progress}%` : "0%",
              background: `linear-gradient(90deg, ${benefit.color}, ${benefit.color}99)`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

function CtaSection() {
  return (
    <section id="download" className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <div
          className="relative rounded-3xl p-12 text-center overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #2e5bff 0%, #5b30ff 50%, #7c3aed 100%)",
          }}
        >
          <div
            className="animate-blob absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-20 blur-3xl"
            style={{ background: "white" }}
          />
          <div
            className="animate-blob-delayed absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-20 blur-3xl"
            style={{ background: "white" }}
          />

          <div className="relative z-10">
            <div className="flex justify-center mb-6">
              <img src={logoPath} alt="Clippo" className="h-16 w-16 object-contain" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-4 tracking-tight">
              Start learning from
              <br />
              what you watch
            </h2>
            <p className="text-white/75 text-lg mb-10 max-w-lg mx-auto">
              Join early users turning content into knowledge. Download free today.
            </p>

            <div className="flex flex-col items-center gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full font-bold text-lg text-[#2e5bff] transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  background: "white",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
                }}
                data-testid="cta-download-clippo"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Clippo
              </a>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-200 hover:scale-105 active:scale-95"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    border: "1.5px solid rgba(255,255,255,0.4)",
                    color: "white",
                  }}
                  data-testid="cta-app-store"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  App Store
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-200 hover:scale-105 active:scale-95"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    border: "1.5px solid rgba(255,255,255,0.4)",
                    color: "white",
                  }}
                  data-testid="cta-google-play"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3.18 23.76c.3.17.64.24.99.21L15.23 12 11.97 8.74 3.18 23.76zm18.62-11.43L19 10.85l-3.77 3.77 3.77 3.77 2.83-1.58c.8-.45.8-1.68-.03-2.48zM.15 1.08C.06 1.34 0 1.62 0 1.93v20.14c0 .31.06.59.15.85l.1.1L11.44 12 .25.98l-.1.1zm14.59 8.04L3.18.24c-.35-.2-.71-.24-1.03-.13L11.97 10.11l2.77-1z"/>
                  </svg>
                  Google Play
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <img src={logoPath} alt="Clippo" className="h-7 w-7 object-contain" />
          <span className="font-bold text-gray-900">Clippo</span>
        </div>
        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Clippo. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="#"
            className="text-sm text-gray-400 hover:text-[#2e5bff] transition-colors"
            data-testid="footer-privacy"
          >
            Privacy
          </a>
          <a
            href="#"
            className="text-sm text-gray-400 hover:text-[#2e5bff] transition-colors"
            data-testid="footer-terms"
          >
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="bg-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <AiSection />
      <ValueSection />
      <CtaSection />
      <Footer />
    </div>
  );
}
