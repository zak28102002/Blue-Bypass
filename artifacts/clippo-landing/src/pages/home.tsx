import { useEffect, useRef, useState } from "react";
import newLogoPath from "/clipo-logo-new.png";
import cloudPath from "/clipo-cloud.png";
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
        <div className="flex items-center gap-2.5">
          <img
            src={newLogoPath}
            alt="Clipo"
            className="h-9 w-9 object-contain rounded-xl"
          />
          <span className="font-extrabold text-xl text-gray-900 tracking-tight" data-testid="nav-logo-text">
            Clipo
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
  style,
  mobileScale,
}: {
  screenshot: string;
  style?: React.CSSProperties;
  mobileScale?: boolean;
}) {
  const w = mobileScale ? "clamp(155px, 42vw, 220px)" : "220px";
  const h = mobileScale ? "clamp(330px, 90vw, 470px)" : "470px";

  return (
    <div style={style}>
      <div
        style={{
          position: "relative",
          width: w,
          height: h,
          background: "#1a1a2e",
          border: "6px solid #2a2a3e",
          borderRadius: "2.5rem",
          overflow: "hidden",
          boxShadow: "0 40px 80px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(255,255,255,0.08)",
        }}
      >
        {/* Dynamic island / notch flush at top */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 10,
            width: "88px",
            height: "28px",
            background: "#0f0f1a",
            borderRadius: "0 0 18px 18px",
          }}
        />
        <img
          src={screenshot}
          alt="Clipo app screen"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top",
            display: "block",
          }}
        />
        {/* Home indicator */}
        <div
          style={{
            position: "absolute",
            bottom: "6px",
            left: "50%",
            transform: "translateX(-50%)",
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
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      style={{
        background: "linear-gradient(160deg, #f0f4ff 0%, #e8eeff 30%, #ffffff 70%, #ffffff 100%)",
      }}
    >
      {/* Seamless bottom fade so no hard line */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: "220px",
          background: "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.85) 60%, #ffffff 100%)",
        }}
      />
      {/* Background blobs */}
      <div
        className="animate-blob absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #2e5bff, #6b83ff)" }}
      />
      <div
        className="animate-blob-delayed absolute top-1/3 -right-48 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #2e5bff, #90a8ff)" }}
      />
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Text */}
          <div className="space-y-8 animate-fade-in-up">
            {/* Badge — more refined, no generic pill */}
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center text-xs font-semibold tracking-widest uppercase"
                style={{ color: "#2e5bff", letterSpacing: "0.12em" }}
                data-testid="hero-badge"
              >
                Turn content into knowledge
              </span>
            </div>

            <div className="space-y-5">
              <h1
                className="font-extrabold leading-[1.1] text-gray-900 tracking-tight"
                style={{ fontSize: "clamp(2.5rem, 5vw, 3.75rem)" }}
                data-testid="hero-headline"
              >
                Watch it once.
                <br />
                <span className="gradient-text">Remember it forever.</span>
              </h1>
              <p
                className="text-lg text-gray-500 leading-relaxed max-w-lg"
                data-testid="hero-subheadline"
              >Clipo turns any video into clear notes,
              key ideas, and action steps instantly.</p>
              <p className="text-sm font-medium" style={{ color: "#2e5bff", opacity: 0.7 }}>
                From scroll → to knowledge → to action
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#download"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-full text-white font-semibold text-sm transition-all duration-200 hover:opacity-90 hover:scale-105 active:scale-95 shadow-lg"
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
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.9)",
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
              className="text-xs text-gray-400 flex flex-wrap items-center gap-2"
              data-testid="hero-social-proof"
            >
              <span className="flex -space-x-2">
                {["#6b83ff", "#2e5bff", "#1a45e0"].map((c, i) => (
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

          {/* Right: Phones + Cloud mascot */}
          <div className="relative flex justify-center items-center" style={{ height: "clamp(340px, 90vw, 580px)" }}>
            {/* Soft glow behind phones */}
            <div
              className="absolute inset-0"
              style={{
                background: "radial-gradient(ellipse 60% 50% at 50% 55%, rgba(46,91,255,0.18) 0%, transparent 70%)",
              }}
            />

            {/* Phone group */}
            <div className="relative flex items-end justify-center gap-4" style={{ zIndex: 5 }}>
              {/* Side phones — hidden on mobile, visible on lg+ */}
              <div
                className="hidden lg:block animate-float-delayed"
                style={{
                  transform: "perspective(1000px) rotateY(18deg) rotateX(3deg) translateY(30px) scale(0.88)",
                  marginBottom: "-20px",
                  opacity: 0.9,
                }}
              >
                <PhoneMockup screenshot={screenMascot} />
              </div>

              {/* Center phone — always visible, scaled for mobile */}
              <div
                className="animate-float"
                style={{
                  transform: "perspective(1000px) rotateY(0deg) scale(1)",
                  filter: "drop-shadow(0 40px 60px rgba(46,91,255,0.25))",
                  zIndex: 10,
                }}
              >
                <PhoneMockup screenshot={screenHome} mobileScale />
              </div>

              <div
                className="hidden lg:block animate-float-delayed-2"
                style={{
                  transform: "perspective(1000px) rotateY(-18deg) rotateX(3deg) translateY(30px) scale(0.88)",
                  marginBottom: "-20px",
                  opacity: 0.9,
                }}
              >
                <PhoneMockup screenshot={screenNotes} />
              </div>
            </div>

            {/* Cloud mascot */}
            <div
              className="animate-float-delayed absolute"
              style={{
                bottom: "10px",
                right: "10px",
                zIndex: 20,
                filter: "drop-shadow(0 8px 24px rgba(46,91,255,0.25))",
              }}
            >
              <img
                src={cloudPath}
                alt="Clipo mascot"
                className="w-20 lg:w-40"
                style={{ height: "auto" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden bg-white">
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Refined label — no pill, just understated type */}
        <p
          className="text-xs font-bold uppercase tracking-widest mb-5"
          style={{ color: "#2e5bff", letterSpacing: "0.15em" }}
        >
          The reality
        </p>
        <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900 mb-5 tracking-tight">
          You save it.{" "}
          <span className="text-gray-300">You forget it.</span>
        </h2>
        <p className="text-lg text-gray-400 max-w-md mx-auto mb-16 leading-relaxed">Hours of content, gone. No notes, no action, no memory, just another saved video you'll never rewatch.</p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
          {/* Social media icons — faded, blurred */}
          <div className="flex flex-col items-center gap-4">
            <div className="flex gap-3">
              {[
                { name: "YouTube", color: "#ff0000", icon: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
                { name: "TikTok", color: "#555", icon: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" },
              ].map((s) => (
                <div
                  key={s.name}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: `${s.color}08`,
                    border: `1px solid ${s.color}15`,
                    opacity: 0.3,
                    filter: "blur(0.5px)",
                  }}
                >
                  <svg className="w-7 h-7" fill={s.color} viewBox="0 0 24 24">
                    <path d={s.icon} />
                  </svg>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-300 font-medium">Hours of content...</p>
          </div>

          {/* Arrow */}
          <div className="flex items-center gap-2 rotate-90 sm:rotate-0">
            <svg className="w-8 h-8 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </div>

          {/* Notes card */}
          <div
            className="rounded-2xl p-5 text-left"
            style={{
              background: "linear-gradient(135deg, rgba(46,91,255,0.04) 0%, rgba(46,91,255,0.08) 100%)",
              border: "1px solid rgba(46,91,255,0.12)",
              minWidth: "200px",
            }}
          >
            <p className="text-xs font-bold text-[#2e5bff] mb-3 tracking-wide uppercase" style={{ letterSpacing: "0.1em" }}>Key Takeaways</p>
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
    <section id="features" className="py-24 relative overflow-hidden bg-white">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p
            className="text-xs font-bold uppercase tracking-widest mb-5"
            style={{ color: "#2e5bff", letterSpacing: "0.15em" }}
          >
            The solution
          </p>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            Now it becomes{" "}
            <span className="gradient-text">useful</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="group relative p-7 rounded-3xl bg-white border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
              style={{ boxShadow: "0 4px 20px rgba(46,91,255,0.06)", animationDelay: `${i * 0.1}s` }}
              data-testid={`feature-card-${i}`}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: "rgba(46, 91, 255, 0.08)" }}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              <div
                className="absolute bottom-0 left-0 right-0 h-1 rounded-b-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(90deg, #2e5bff, #5b7fff)" }}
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
    <section id="ai" className="py-24 relative overflow-hidden bg-white">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <p
                className="text-xs font-bold uppercase tracking-widest mb-5"
                style={{ color: "#2e5bff", letterSpacing: "0.15em" }}
              >
                AI-powered
              </p>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-5">
                Meet{" "}
                <span className="gradient-text">Clipo</span>
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed">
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
                  <p className="text-xs text-gray-400 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div
              className="relative rounded-3xl p-6 space-y-4"
              style={{
                background: "white",
                border: "1px solid rgba(46,91,255,0.1)",
                boxShadow: "0 20px 60px rgba(46,91,255,0.10)",
              }}
              data-testid="ai-chat-preview"
            >
              <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #2e5bff, #5b7fff)" }}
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

              <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                <div
                  className="flex-1 px-4 py-2.5 rounded-full text-sm text-gray-400"
                  style={{ background: "rgba(0,0,0,0.03)", border: "1px solid rgba(0,0,0,0.06)" }}
                >
                  Ask Clipo anything...
                </div>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #2e5bff, #5b7fff)" }}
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
    <section className="py-24 relative bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p
            className="text-xs font-bold uppercase tracking-widest mb-5"
            style={{ color: "#2e5bff", letterSpacing: "0.15em" }}
          >
            Why Clipo
          </p>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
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
      <p className="text-sm text-gray-400 leading-relaxed mb-5">{benefit.description}</p>

      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-gray-300">Impact</span>
          <span className="font-semibold" style={{ color: benefit.color }}>
            {benefit.progress}%
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{
              width: animated ? `${benefit.progress}%` : "0%",
              background: `linear-gradient(90deg, ${benefit.color}, ${benefit.color}aa)`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

function CtaSection() {
  return (
    <section id="download" className="py-24 relative overflow-hidden bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div
          className="relative rounded-3xl px-6 py-10 sm:p-12 text-center overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #1e46e8 0%, #2e5bff 50%, #5b7fff 100%)",
          }}
        >
          {/* Subtle blobs inside CTA */}
          <div
            className="animate-blob absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-15 blur-3xl"
            style={{ background: "white" }}
          />
          <div
            className="animate-blob-delayed absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-15 blur-3xl"
            style={{ background: "white" }}
          />

          <div className="relative z-10">
            {/* New logo in CTA */}
            <div className="flex justify-center mb-6">
              <img
                src={newLogoPath}
                alt="Clipo"
                className="rounded-2xl"
                style={{ width: "72px", height: "72px", objectFit: "contain" }}
              />
            </div>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-white mb-4 tracking-tight">
              Start learning from
              <br />
              what you watch
            </h2>
            <p className="mb-10 max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.125rem" }}>
              Join early users turning content into knowledge. Download free today.
            </p>

            <div className="flex flex-col items-center gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full font-bold text-lg transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  background: "white",
                  color: "#2e5bff",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
                }}
                data-testid="cta-download-clipo"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Clipo
              </a>

              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-200 hover:scale-105 active:scale-95"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    border: "1.5px solid rgba(255,255,255,0.35)",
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
                    border: "1.5px solid rgba(255,255,255,0.35)",
                    color: "white",
                  }}
                  data-testid="cta-google-play"
                >
                  {/* Corrected Google Play icon */}
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199a1 1 0 010 1.732l-1.969 1.137L13.79 12l1.938-1.938 1.97 1.446zM5.864 3.658L16.8 9.99l-2.302 2.302-8.634-8.634z"/>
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
    <footer className="py-10 border-t border-gray-100 bg-white">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <img
            src={newLogoPath}
            alt="Clipo"
            className="h-7 w-7 object-contain rounded-lg"
          />
          <span className="font-bold text-gray-900">Clipo</span>
        </div>
        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Clipo. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a href="/privacy" className="text-sm text-gray-400 hover:text-[#2e5bff] transition-colors" data-testid="footer-privacy">
            Privacy
          </a>
          <a href="/terms" className="text-sm text-gray-400 hover:text-[#2e5bff] transition-colors" data-testid="footer-terms">
            Terms
          </a>
          <a href="mailto:cliposupp@gmail.com" className="text-sm text-gray-400 hover:text-[#2e5bff] transition-colors" data-testid="footer-contact">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="bg-white overflow-x-hidden w-full max-w-full">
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
