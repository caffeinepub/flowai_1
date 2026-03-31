import { useCallback, useEffect, useRef, useState } from "react";

// ============================================================
// CUSTOM HOOK: useInView
// ============================================================
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}

// ============================================================
// NAVBAR
// ============================================================
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }, []);

  const navLinks = ["solutions", "features", "demo", "contact"];

  return (
    <nav
      data-ocid="nav.panel"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 animate-navbar ${
        scrolled ? "navbar-blur" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          className="flex items-center gap-2 cursor-pointer bg-transparent border-none p-0"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Go to top"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #00D2FF, #6C5CE7)" }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              role="img"
              aria-label="FlowAI logo icon"
            >
              <title>FlowAI logo icon</title>
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span
            className="text-xl font-heading text-gradient-cyan"
            style={{ fontWeight: 800 }}
          >
            FlowAI
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((id) => (
            <button
              key={id}
              type="button"
              data-ocid={`nav.${id}.link`}
              onClick={() => scrollTo(id)}
              className="text-sm font-medium capitalize text-[#B8C3D6] hover:text-[#00D2FF] transition-colors duration-200 bg-transparent border-none cursor-pointer"
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            data-ocid="nav.cta.button"
            onClick={() => scrollTo("contact")}
            className="btn-outline-cyan px-5 py-2 rounded-full text-sm font-semibold"
          >
            Get Started
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="md:hidden text-[#B8C3D6] p-2 bg-transparent border-none cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            role="img"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <title>{menuOpen ? "Close menu" : "Open menu"}</title>
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden navbar-blur px-6 pb-4 flex flex-col gap-4">
          {navLinks.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollTo(id)}
              className="text-left capitalize text-[#B8C3D6] hover:text-[#00D2FF] font-medium bg-transparent border-none cursor-pointer"
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="btn-outline-cyan px-5 py-2 rounded-full text-sm font-semibold w-fit"
          >
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
}

// ============================================================
// BACKGROUND BLOBS & PARTICLES
// ============================================================
const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  duration: `${6 + (i % 5) * 2}s`,
  delay: `${(i % 8) * 1.1}s`,
  opacity: 0.2 + (i % 5) * 0.1,
  dx: `${((i * 17) % 120) - 60}px`,
  dy: `${-50 - (i % 5) * 20}px`,
}));

function BackgroundBlobs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div
        className="animate-blob absolute"
        style={{
          width: 700,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,210,255,0.07) 0%, transparent 70%)",
          top: "-200px",
          left: "-200px",
        }}
      />
      <div
        className="animate-blob absolute"
        style={{
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(108,92,231,0.08) 0%, transparent 70%)",
          bottom: "10%",
          right: "-150px",
          animationDelay: "-3s",
        }}
      />
      <div
        className="animate-blob absolute"
        style={{
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,210,255,0.05) 0%, transparent 70%)",
          top: "40%",
          left: "30%",
          animationDelay: "-6s",
        }}
      />
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={
            {
              left: p.left,
              top: p.top,
              animationDuration: p.duration,
              animationDelay: p.delay,
              opacity: p.opacity,
              "--dx": p.dx,
              "--dy": p.dy,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

// ============================================================
// HERO SECTION
// ============================================================
const AVATAR_COLORS = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"];
const AVATAR_LABELS = ["R", "M", "A", "S"];

function HeroSection() {
  return (
    <section
      id="solutions"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          style={{
            position: "absolute",
            bottom: "-100px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "140vw",
            height: "300px",
            background:
              "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(0,210,255,0.12) 0%, transparent 70%)",
          }}
        />
        <div
          className="animate-blob absolute"
          style={{
            top: "20%",
            right: "5%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(108,92,231,0.15) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Left */}
        <div>
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 animate-fadeInUp"
            style={{
              background: "rgba(0,210,255,0.1)",
              border: "1px solid rgba(0,210,255,0.3)",
              color: "#00D2FF",
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-glow-pulse"
              style={{ background: "#00D2FF" }}
            />
            AI-Powered Business Automation
          </div>

          <h1
            className="font-heading text-white leading-tight mb-6 animate-fadeInUp"
            style={{
              fontSize: "clamp(42px, 5vw, 64px)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              animationDelay: "0.2s",
            }}
          >
            Automate Your <span className="text-gradient-hero">Business</span>
            <br />
            with AI
          </h1>

          <p
            className="text-[#B8C3D6] text-lg mb-10 leading-relaxed max-w-lg animate-fadeInUp"
            style={{ animationDelay: "0.35s" }}
          >
            Turn customer messages into orders automatically with FlowAI. Save
            time, increase revenue, and never miss a customer again.
          </p>

          <div
            className="flex flex-wrap gap-4 animate-fadeInUp"
            style={{ animationDelay: "0.5s" }}
          >
            <button
              type="button"
              data-ocid="hero.demo.button"
              onClick={() =>
                window.open(
                  "https://creator.voiceflow.com/share/69cc2df355e9b29ca791d6b2/development",
                  "_blank",
                  "noopener,noreferrer",
                )
              }
              className="btn-glow-cyan px-8 py-3.5 rounded-full text-base flex items-center gap-2"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                role="img"
                aria-label="Play"
              >
                <title>Play</title>
                <circle cx="12" cy="12" r="10" />
                <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" />
              </svg>
              Get Demo
            </button>
            <a
              data-ocid="hero.whatsapp.button"
              href="https://wa.me/916305572091"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp px-8 py-3.5 rounded-full text-base flex items-center gap-2"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="#25D366"
                role="img"
                aria-label="WhatsApp"
              >
                <title>WhatsApp</title>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>

          <div
            className="flex items-center gap-4 mt-10 animate-fadeInUp"
            style={{ animationDelay: "0.65s" }}
          >
            <div className="flex -space-x-2">
              {AVATAR_COLORS.map((c, i) => (
                <div
                  key={AVATAR_LABELS[i]}
                  className="w-8 h-8 rounded-full border-2 border-[#0B1C3D] flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: c }}
                >
                  {AVATAR_LABELS[i]}
                </div>
              ))}
            </div>
            <div>
              <div className="text-sm text-white font-semibold">
                200+ businesses
              </div>
              <div className="text-xs text-[#7F8BA3]">already automated</div>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="relative flex justify-center items-center">
          <div
            className="animate-float-slow"
            style={{ filter: "drop-shadow(0 0 40px rgba(0,210,255,0.25))" }}
          >
            <img
              src="/assets/generated/hero-illustration.dim_800x700.png"
              alt="FlowAI AI business automation dashboard"
              className="w-full max-w-lg rounded-2xl"
            />
          </div>

          <div
            className="animate-float absolute top-12 left-0 hidden lg:block"
            style={{
              background: "linear-gradient(135deg, #0D1B38, #0A1628)",
              border: "1px solid rgba(0,210,255,0.3)",
              borderRadius: "12px",
              padding: "10px 14px",
              animationDelay: "1s",
              boxShadow: "0 4px 20px rgba(0,210,255,0.15)",
            }}
          >
            <div className="text-xs text-[#B8C3D6] flex items-center gap-2">
              <span>💬</span>
              <span>New order received!</span>
            </div>
          </div>

          <div
            className="animate-float absolute bottom-20 right-0 hidden lg:block"
            style={{
              background: "linear-gradient(135deg, #0D1B38, #0A1628)",
              border: "1px solid rgba(108,92,231,0.35)",
              borderRadius: "12px",
              padding: "10px 14px",
              animationDelay: "2s",
              boxShadow: "0 4px 20px rgba(108,92,231,0.15)",
            }}
          >
            <div className="text-xs text-[#B8C3D6] flex items-center gap-2">
              <span>🤖</span>
              <span>AI replied instantly</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// PROBLEM SECTION
// ============================================================
const PROBLEMS = [
  {
    id: "missed",
    icon: "📩",
    title: "Missed Messages",
    desc: "Customers send orders on WhatsApp and Instagram. You're too busy to respond in time — they order elsewhere.",
  },
  {
    id: "calls",
    icon: "📞",
    title: "Too Many Calls",
    desc: "Your phone rings non-stop. Staff can't take calls and handle operations at the same time. Orders get lost in the noise.",
  },
  {
    id: "confusion",
    icon: "😤",
    title: "Order Confusion",
    desc: "Handwritten slips, verbal orders, half-typed messages. Items get missed, customers get frustrated.",
  },
];

function ProblemSection() {
  const titleRef = useInView();
  const card0 = useInView();
  const card1 = useInView();
  const card2 = useInView();
  const cardRefs = [card0, card1, card2];

  return (
    <section id="features" className="relative py-28 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div ref={titleRef} className="in-view-hidden text-center mb-16">
          <h2
            className="font-heading text-white mb-4"
            style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800 }}
          >
            Still managing orders{" "}
            <span className="text-gradient-cyan">manually?</span>
          </h2>
          <p className="text-[#7F8BA3] text-lg max-w-xl mx-auto">
            Every missed message is a missed sale. Here's what's costing your
            business every day.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PROBLEMS.map((p, i) => (
            <div
              key={p.id}
              ref={cardRefs[i]}
              className="in-view-hidden card-problem p-8"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div
                className="text-4xl mb-4 w-16 h-16 rounded-xl flex items-center justify-center"
                style={{
                  background: "rgba(200,50,30,0.12)",
                  fontSize: "2rem",
                }}
              >
                {p.icon}
              </div>
              <h3
                className="text-white font-heading text-xl mb-3"
                style={{ fontWeight: 700 }}
              >
                {p.title}
              </h3>
              <p className="text-[#B8C3D6] text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        <div
          className="mt-12 rounded-2xl flex flex-col md:flex-row items-center gap-6 p-8"
          style={{
            background:
              "linear-gradient(135deg, rgba(200,50,30,0.07), rgba(20,10,10,0.5))",
            border: "1px solid rgba(200,50,30,0.2)",
          }}
        >
          <div className="text-6xl">👨‍💼</div>
          <div>
            <div
              className="text-white font-heading text-lg mb-1"
              style={{ fontWeight: 700 }}
            >
              Sound familiar?
            </div>
            <p className="text-[#B8C3D6] text-sm max-w-2xl">
              You started your business to serve great customers — not to spend
              hours managing WhatsApp messages, missed calls, and confused
              orders. There's a better way.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SOLUTION SECTION
// ============================================================
const FEATURES = [
  {
    id: "chatbot",
    icon: "🤖",
    title: "AI Chatbot",
    color: "rgba(0,210,255,0.12)",
    borderColor: "rgba(0,210,255,0.2)",
    bullets: [
      "Instantly replies to every message",
      "Sends menu automatically",
      "Takes orders 24/7",
      "Handles FAQs without you",
    ],
  },
  {
    id: "whatsapp",
    icon: "💬",
    title: "WhatsApp Automation",
    color: "rgba(108,92,231,0.12)",
    borderColor: "rgba(108,92,231,0.25)",
    bullets: [
      "Works round the clock 24/7",
      "Zero missed customers",
      "3x faster response time",
      "Multi-language support",
    ],
  },
  {
    id: "website",
    icon: "🌐",
    title: "Website Setup",
    color: "rgba(0,210,255,0.08)",
    borderColor: "rgba(0,210,255,0.15)",
    bullets: [
      "Beautiful menu website",
      "Mobile-first optimized",
      "Easy online ordering",
      "Live in 48 hours",
    ],
  },
];

function SolutionSection() {
  const titleRef = useInView();
  const feat0 = useInView();
  const feat1 = useInView();
  const feat2 = useInView();
  const featRefs = [feat0, feat1, feat2];

  return (
    <section id="features-detail" className="relative py-28 px-6">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,210,255,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-[1200px] mx-auto">
        <div ref={titleRef} className="in-view-hidden text-center mb-16">
          <h2
            className="font-heading text-white mb-4"
            style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800 }}
          >
            We automate <span className="text-gradient-cyan">everything</span>{" "}
            for you
          </h2>
          <p className="text-[#7F8BA3] text-lg max-w-xl mx-auto">
            Three powerful systems working together so you can focus on what
            matters — your business.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {FEATURES.map((f, i) => (
            <div
              key={f.id}
              ref={featRefs[i]}
              className="in-view-hidden card-dark p-8"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6"
                style={{
                  background: f.color,
                  border: `1px solid ${f.borderColor}`,
                }}
              >
                {f.icon}
              </div>
              <h3
                className="text-white font-heading text-xl mb-5"
                style={{ fontWeight: 700 }}
              >
                {f.title}
              </h3>
              <ul className="space-y-3">
                {f.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-sm text-[#B8C3D6]"
                  >
                    <span
                      style={{ color: "#00D2FF", marginTop: "2px" }}
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// HOW IT WORKS
// ============================================================
const STEPS = [
  {
    id: "setup",
    num: "01",
    title: "We Set Up Your System",
    desc: "We configure the AI bot, WhatsApp integration, and your menu website. Zero effort from you.",
    dir: "left" as const,
  },
  {
    id: "message",
    num: "02",
    title: "Customers Message You",
    desc: "Customers send messages on WhatsApp, Instagram, or your website just like they normally would.",
    dir: "up" as const,
  },
  {
    id: "ai",
    num: "03",
    title: "AI Handles Everything",
    desc: "FlowAI instantly replies, takes the order, confirms details, and notifies your team. Done.",
    dir: "right" as const,
  },
];

function HowItWorksSection() {
  const titleRef = useInView();
  const step0 = useInView();
  const step1 = useInView();
  const step2 = useInView();
  const stepRefs = [step0, step1, step2];

  return (
    <section className="relative py-28 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div ref={titleRef} className="in-view-hidden text-center mb-20">
          <h2
            className="font-heading text-white mb-4"
            style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800 }}
          >
            Simple <span className="text-gradient-cyan">3-Step</span> Setup
          </h2>
          <p className="text-[#7F8BA3] text-lg max-w-xl mx-auto">
            We do all the heavy lifting. You'll be live and taking automated
            orders within 48 hours.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-start gap-0">
          {STEPS.map((step, i) => {
            const animClass =
              step.dir === "left"
                ? "in-view-left"
                : step.dir === "right"
                  ? "in-view-right"
                  : "in-view-hidden";
            return (
              <div
                key={step.id}
                className="flex md:flex-col items-start md:items-center flex-1 relative"
              >
                <div
                  ref={stepRefs[i]}
                  className={`${animClass} flex flex-col items-start md:items-center text-left md:text-center`}
                  style={{ transitionDelay: `${i * 0.2}s`, width: "100%" }}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center font-heading text-lg text-[#040813] mb-6 flex-shrink-0 animate-glow-pulse"
                    style={{
                      background: "linear-gradient(135deg, #00D2FF, #6C5CE7)",
                      fontWeight: 800,
                      animationDelay: `${i * 0.5}s`,
                    }}
                  >
                    {step.num}
                  </div>
                  <h3
                    className="text-white font-heading text-lg mb-3"
                    style={{ fontWeight: 700 }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-[#B8C3D6] text-sm leading-relaxed max-w-[220px]">
                    {step.desc}
                  </p>
                </div>

                {i < STEPS.length - 1 && (
                  <div
                    className="hidden md:block step-connector mx-4 mt-8"
                    style={{ minWidth: 40 }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// DEMO SECTION
// ============================================================
type ChatMessage = {
  id: string;
  from: "customer" | "bot";
  text: string;
  isMenu?: boolean;
};

const CHAT_SEQUENCE = [
  {
    delay: 500,
    typing: false,
    msg: {
      id: "m1",
      from: "customer" as const,
      text: "Hi! I want to order a burger 🍔",
    },
  },
  { delay: 1200, typing: true, msg: null },
  {
    delay: 2400,
    typing: false,
    msg: {
      id: "m2",
      from: "bot" as const,
      text: "Hi! Welcome to FlowAI Business 🤖✨",
    },
  },
  {
    delay: 3000,
    typing: false,
    msg: { id: "m3", from: "bot" as const, text: "Here's our menu for you:" },
  },
  {
    delay: 3600,
    typing: false,
    msg: {
      id: "m4",
      from: "bot" as const,
      text: "🍔 Classic Burger — $8.99\n🍟 Loaded Fries — $4.99\n🥤 Soft Drink — $2.49\n🌮 Spicy Wrap — $7.99",
      isMenu: true,
    },
  },
  {
    delay: 4800,
    typing: false,
    msg: {
      id: "m5",
      from: "customer" as const,
      text: "I'll take 1 Classic Burger + Fries please!",
    },
  },
  { delay: 5400, typing: true, msg: null },
  {
    delay: 6800,
    typing: false,
    msg: {
      id: "m6",
      from: "bot" as const,
      text: "✅ Order confirmed! 1x Classic Burger + 1x Loaded Fries = $13.98",
    },
  },
  {
    delay: 7600,
    typing: false,
    msg: {
      id: "m7",
      from: "bot" as const,
      text: "Your order is being prepared. Ready in ~15 mins! 🎉",
    },
  },
];

const DEMO_FEATURES = [
  {
    id: "instant",
    icon: "⚡",
    title: "Instant Response",
    desc: "AI replies in under 1 second, every time, 24/7.",
  },
  {
    id: "smart",
    icon: "🧠",
    title: "Smart Understanding",
    desc: "Understands natural language orders — no menu number needed.",
  },
  {
    id: "confirm",
    icon: "✅",
    title: "Auto Confirmation",
    desc: "Confirms order details, total, and estimated time automatically.",
  },
];

function DemoSection() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [showTyping, setShowTyping] = useState(false);
  const [started, setStarted] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const titleRef = useInView();
  const demoFeat0 = useInView();
  const demoFeat1 = useInView();
  const demoFeat2 = useInView();
  const demoFeatRefs = [demoFeat0, demoFeat1, demoFeat2];

  useEffect(() => {
    const el = phoneRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const timers: ReturnType<typeof setTimeout>[] = [];

    for (const item of CHAT_SEQUENCE) {
      if (item.typing) {
        const t = setTimeout(() => {
          setShowTyping(true);
          requestAnimationFrame(() => {
            chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
          });
        }, item.delay);
        timers.push(t);
      } else if (item.msg) {
        const msg = item.msg;
        const t = setTimeout(() => {
          setShowTyping(false);
          setMessages((prev) => [...prev, msg]);
          requestAnimationFrame(() => {
            chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
          });
        }, item.delay);
        timers.push(t);
      }
    }

    return () => {
      for (const t of timers) clearTimeout(t);
    };
  }, [started]);

  return (
    <section id="demo" className="relative py-28 px-6">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 50% 50%, rgba(108,92,231,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-[1200px] mx-auto">
        <div ref={titleRef} className="in-view-hidden text-center mb-16">
          <h2
            className="font-heading text-white mb-4"
            style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800 }}
          >
            See FlowAI <span className="text-gradient-cyan">in action</span>
          </h2>
          <p className="text-[#7F8BA3] text-lg max-w-xl mx-auto">
            Watch our AI handle a real customer order from hello to confirmation
            — automatically.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-16">
          {/* Phone mockup */}
          <div
            ref={phoneRef}
            className="phone-mockup animate-glow-pulse flex-shrink-0 flex flex-col"
          >
            <div
              className="flex items-center gap-3 px-4 py-3 flex-shrink-0"
              style={{ background: "#075E54", paddingTop: "24px" }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                style={{
                  background: "linear-gradient(135deg, #00D2FF, #6C5CE7)",
                }}
              >
                FA
              </div>
              <div>
                <div className="text-white text-sm font-semibold">
                  FlowAI Bot
                </div>
                <div className="text-[#8BC9C3] text-xs flex items-center gap-1">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"
                    aria-hidden="true"
                  />
                  online
                </div>
              </div>
            </div>

            <div
              className="flex-1 overflow-y-auto px-3 py-4 space-y-3"
              style={{
                background: "linear-gradient(180deg, #0A1220 0%, #080E1C 100%)",
                scrollbarWidth: "none",
              }}
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex message-animate ${
                    msg.from === "customer" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className="max-w-[80%] px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line"
                    style={{
                      background:
                        msg.from === "customer"
                          ? "linear-gradient(135deg, #00D2FF, #0099CC)"
                          : msg.isMenu
                            ? "rgba(108,92,231,0.2)"
                            : "rgba(255,255,255,0.07)",
                      color: msg.from === "customer" ? "#040813" : "#E8EDF5",
                      borderRadius:
                        msg.from === "customer"
                          ? "18px 18px 4px 18px"
                          : "18px 18px 18px 4px",
                      border: msg.isMenu
                        ? "1px solid rgba(108,92,231,0.4)"
                        : "none",
                      fontWeight: msg.from === "customer" ? 600 : 400,
                    }}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {showTyping && (
                <div className="flex justify-start message-animate">
                  <div
                    className="px-4 py-3 flex items-center gap-1"
                    style={{
                      background: "rgba(255,255,255,0.07)",
                      borderRadius: "18px 18px 18px 4px",
                    }}
                  >
                    <span className="typing-dot" />
                    <span className="typing-dot" />
                    <span className="typing-dot" />
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>
          </div>

          {/* Side features */}
          <div className="max-w-sm">
            <div className="space-y-6">
              {DEMO_FEATURES.map((item, i) => (
                <div
                  key={item.id}
                  ref={demoFeatRefs[i]}
                  className="in-view-right flex gap-4"
                  style={{ transitionDelay: `${i * 0.15}s` }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{
                      background: "rgba(0,210,255,0.1)",
                      border: "1px solid rgba(0,210,255,0.2)",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      className="text-white font-heading mb-1"
                      style={{ fontWeight: 700 }}
                    >
                      {item.title}
                    </div>
                    <p className="text-[#B8C3D6] text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// BENEFITS SECTION
// ============================================================
const BENEFITS = [
  {
    id: "orders",
    icon: "📈",
    title: "Increase Orders",
    desc: "Never miss a customer inquiry. Convert every message into a confirmed order automatically.",
  },
  {
    id: "time",
    icon: "⏱️",
    title: "Save Time",
    desc: "Stop spending hours on WhatsApp. Let AI handle ordering so you focus on what matters most.",
  },
  {
    id: "staff",
    icon: "👥",
    title: "Reduce Staff Workload",
    desc: "Your team handles fewer interruptions, reducing errors and improving overall workflow.",
  },
  {
    id: "miss",
    icon: "🔔",
    title: "Never Miss Customers",
    desc: "AI works 24/7 even when you're closed. Capture late-night and early-morning orders.",
  },
];

const STATS = [
  { val: "3x", label: "More Orders" },
  { val: "<1s", label: "Reply Speed" },
  { val: "24/7", label: "Always On" },
  { val: "200+", label: "Businesses" },
];

function BenefitsSection() {
  const titleRef = useInView();
  const ben0 = useInView();
  const ben1 = useInView();
  const ben2 = useInView();
  const ben3 = useInView();
  const benRefs = [ben0, ben1, ben2, ben3];

  return (
    <section className="relative py-28 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div ref={titleRef} className="in-view-hidden text-center mb-16">
          <h2
            className="font-heading text-white mb-4"
            style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800 }}
          >
            Why <span className="text-gradient-cyan">FlowAI?</span>
          </h2>
          <p className="text-[#7F8BA3] text-lg max-w-xl mx-auto">
            Join 200+ businesses already growing with automated ordering.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.map((b, i) => (
            <div
              key={b.id}
              ref={benRefs[i]}
              className="in-view-hidden card-dark p-8 text-center group"
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="relative inline-flex mb-6">
                <div
                  className="absolute inset-0 rounded-full blur-xl opacity-60 group-hover:opacity-100 transition-opacity"
                  style={{ background: "rgba(0,210,255,0.2)" }}
                />
                <div
                  className="relative w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                  style={{
                    background: "rgba(0,210,255,0.08)",
                    border: "1px solid rgba(0,210,255,0.2)",
                  }}
                >
                  {b.icon}
                </div>
              </div>
              <h3
                className="text-white font-heading text-lg mb-3"
                style={{ fontWeight: 700 }}
              >
                {b.title}
              </h3>
              <p className="text-[#B8C3D6] text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        <div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden"
          style={{ border: "1px solid rgba(0,210,255,0.15)" }}
        >
          {STATS.map((s) => (
            <div
              key={s.label}
              className="text-center py-8 px-4"
              style={{ background: "rgba(0,210,255,0.04)" }}
            >
              <div
                className="font-heading text-3xl text-gradient-cyan mb-2"
                style={{ fontWeight: 800 }}
              >
                {s.val}
              </div>
              <div className="text-[#7F8BA3] text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// CTA SECTION
// ============================================================
function CTASection() {
  const ref = useInView();

  return (
    <section id="contact" className="relative py-28 px-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,210,255,0.08) 0%, rgba(108,92,231,0.06) 50%, transparent 80%)",
        }}
      />

      <div ref={ref} className="in-view-hidden max-w-3xl mx-auto text-center">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6"
          style={{
            background: "rgba(108,92,231,0.1)",
            border: "1px solid rgba(108,92,231,0.35)",
            color: "#8B7CF6",
          }}
        >
          <span
            className="w-2 h-2 rounded-full animate-glow-purple"
            style={{ background: "#6C5CE7" }}
          />
          Limited spots available
        </div>

        <h2
          className="font-heading text-white mb-6 leading-tight"
          style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 800 }}
        >
          Ready to automate your{" "}
          <span className="text-gradient-cyan">business?</span>
        </h2>

        <p className="text-[#B8C3D6] text-lg mb-10 max-w-xl mx-auto">
          Join hundreds of businesses already saving time and increasing orders
          with FlowAI.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            data-ocid="cta.demo.button"
            onClick={() =>
              window.open(
                "https://creator.voiceflow.com/share/69cc2df355e9b29ca791d6b2/development",
                "_blank",
                "noopener,noreferrer",
              )
            }
            className="btn-glow-cyan px-10 py-4 rounded-full text-lg flex items-center gap-2"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              role="img"
              aria-label="Play"
            >
              <title>Play</title>
              <path d="M5 3l14 9-14 9V3z" />
            </svg>
            Get Free Demo
          </button>
        </div>

        <p className="text-[#7F8BA3] text-sm mt-6">
          No technical knowledge needed · Setup in 48 hours · Cancel anytime
        </p>
      </div>
    </section>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "flowai.app";

  return (
    <footer
      className="relative pt-16 pb-8 px-6"
      style={{ borderTop: "1px solid rgba(0,210,255,0.1)" }}
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #00D2FF, #6C5CE7)",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  role="img"
                  aria-label="FlowAI logo"
                >
                  <title>FlowAI logo</title>
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <span
                className="text-xl font-heading text-gradient-cyan"
                style={{ fontWeight: 800 }}
              >
                FlowAI
              </span>
            </div>
            <p className="text-[#7F8BA3] text-sm">
              AI Automation for Businesses
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              data-ocid="footer.instagram.link"
              href="https://instagram.com/flowai.in"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
              aria-label="Instagram"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#B8C3D6"
                strokeWidth="1.8"
                role="img"
                aria-label="Instagram"
              >
                <title>Instagram</title>
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="#B8C3D6" stroke="none" />
              </svg>
            </a>
            <a
              data-ocid="footer.whatsapp.link"
              href="https://wa.me/916305572091"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{
                background: "rgba(37,211,102,0.1)",
                border: "1px solid rgba(37,211,102,0.2)",
              }}
              aria-label="WhatsApp"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="#25D366"
                role="img"
                aria-label="WhatsApp"
              >
                <title>WhatsApp</title>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
          </div>
        </div>

        <div
          className="flex flex-col md:flex-row items-center justify-between gap-3 pt-6 text-xs text-[#7F8BA3]"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <span>© {year} FlowAI. All rights reserved.</span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00D2FF] transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// APP ROOT
// ============================================================
export default function App() {
  return (
    <div
      className="relative min-h-screen"
      style={{
        background:
          "linear-gradient(135deg, #0B1C3D 0%, #060E1F 50%, #020408 100%)",
      }}
    >
      <BackgroundBlobs />
      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <ProblemSection />
          <SolutionSection />
          <HowItWorksSection />
          <DemoSection />
          <BenefitsSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
