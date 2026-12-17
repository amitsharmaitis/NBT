export default function App() {

  return (
    <div className="hero-canvas relative min-h-screen flex flex-col justify-between overflow-x-hidden">
      {/* Atmospheric Layered Backgrounds */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 hero-grid-overlay" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 glow-teal-right" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 glow-emerald-bottom-left" />

      {/* FIXED GLASSMORPHISM NAVBAR */}
      <header className="glass-nav fixed top-0 inset-x-0 z-50 h-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-full flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <img
              src="/assets/aistudio/pwa-512x512_5aacf18b.png"
              alt=""
              aria-hidden="true"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover shrink-0 shadow-[0_6px_18px_rgba(16,185,129,0.22)]"
            />
            <div className="flex flex-col leading-none">
              <span className="brand-eyebrow uppercase whitespace-nowrap">NOIDA ELECTRIC</span>
              <span className="text-sm sm:text-base font-extrabold tracking-tight text-white whitespace-nowrap">
                BUS TRACKER
              </span>
            </div>
          </a>
        </div>
      </header>

      {/* MAIN HERO SECTION */}
      <main id="top" className="relative z-10 flex-1 flex items-center pt-20 pb-8 lg:pt-24 lg:pb-10">
        <section id="live-map" className="w-full">
          <div className="max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
            {/* LEFT COLUMN: TEXT CONTENT */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-5">
              {/* Live GPS Pill Badge */}
              <div className="glass-pill inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full dot-neon-green anim-pulse-dot shrink-0" aria-hidden="true" />
                <span className="font-label gps-eyebrow uppercase whitespace-nowrap">
                  LIVE GPS
                </span>
              </div>

              {/* H1 Headline */}
              <h1 className="hero-h1 text-white max-w-2xl text-balance">
                Track Your <span className="headline-green-gradient">Electric Bus</span> in Noida &amp; Greater Noida
              </h1>

              {/* Thin Horizontal Divider with Fade-Out Gradient */}
              <div className="fade-divider w-full max-w-xl" aria-hidden="true" />

              {/* Body Paragraph */}
              <p className="text-base lg:text-lg text-slate-300 max-w-xl leading-relaxed text-pretty">
                Find electric buses near you, follow them live on the map, and never wait at a stop guessing again.
              </p>

              {/* Italic Quote with Green Left Border */}
              <blockquote className="quote-accent pl-4 py-1 text-left max-w-lg">
                <p className="italic text-sm lg:text-base text-slate-200">
                  “Har safar smart, har bus track — Noida ka apna electric bus companion.”
                </p>
              </blockquote>

              {/* Two Glassmorphic CTA Buttons Side by Side */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1 w-full sm:w-auto">
                <a
                  id="download-apk"
                  href="#download-apk"
                  className="glass-cta px-5 py-3.5 rounded-2xl inline-flex items-center gap-3 text-left"
                >
                  <span className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <img
                      src="/assets/aistudio/playstore_b4ef9118.png"
                      alt=""
                      className="w-5 h-5 object-contain"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs font-bold tracking-wider text-neon-bright uppercase">
                      DOWNLOAD APK
                    </span>
                    <span className="text-sm font-semibold text-white">Android v1.0</span>
                  </span>
                </a>

                <a
                  id="open-browser"
                  href="#open-browser"
                  className="glass-cta px-5 py-3.5 rounded-2xl inline-flex items-center gap-3 text-left"
                >
                  <span className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <img
                      src="/assets/aistudio/worldwide_3888a55b.png"
                      alt=""
                      className="w-6 h-6 object-contain"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs font-bold tracking-wider text-slate-300 uppercase">
                      OPEN IN BROWSER
                    </span>
                    <span className="text-sm font-semibold text-white">Live Web App</span>
                  </span>
                </a>
              </div>

              {/* Bottom Stats Row */}
              <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs font-medium text-slate-400">
                <span className="text-slate-200 font-semibold">100% Electric Fleet</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-slate-200 font-semibold">10s Auto Refresh</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-slate-200 font-semibold">2 Cities Covered</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-neon-bright font-semibold">Free No Ads</span>
              </div>
            </div>

            {/* RIGHT COLUMN: HAND-HELD SMARTPHONE MOCKUP */}
            <div
              className="lg:col-span-5 relative flex items-center justify-center py-4 lg:py-0"
              aria-label="Noida Electric Bus mobile app preview"
            >
              {/* Blended Hand-Held NoidaBus Live Tracker Cutout */}
              <div className="mockup-stage anim-visual-float relative w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[490px]">
                {/* Floating Glass Pill: Top Left of Phone */}
                <div className="glass-pill absolute top-[7%] left-[4%] sm:left-[10%] z-20 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full dot-neon-green anim-pulse-dot" aria-hidden="true" />
                  <span className="text-xs font-semibold text-white whitespace-nowrap">Bus 994m away</span>
                </div>

                {/* Floating Glass Pill: Bottom Right of Phone */}
                <div className="glass-pill absolute bottom-[7%] right-[2%] sm:right-[4%] z-20 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl flex items-center gap-2">
                  <img
                    src="/assets/aistudio/lightning_139022e0.png"
                    alt=""
                    className="w-4 h-4 object-contain shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-label text-xs font-bold text-white whitespace-nowrap">
                    Live · UP14TT1677
                  </span>
                </div>

                <img
                  src="/assets/aistudio/Hand_Holding_NoidaBus_Tracking_Smartphone_2a0ae5e9.png"
                  alt="Hand holding smartphone running NoidaBus Dark Live Tracker showing live route R1 and bus UP14TT1677"
                  referrerPolicy="no-referrer"
                  className="mockup-photo"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* COMPACT FOOTER WITH POWERED BY SHARMA BROS BRANDING */}
      <footer className="relative z-10 w-full border-t border-white/[0.08] bg-[#070b10]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            Noida Electric Bus Tracker · Live GPS Transit Companion
          </p>
          <p className="font-semibold text-slate-200 tracking-wide whitespace-nowrap">
            Powered by <span className="text-neon-bright font-bold">Sharma Bros</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
