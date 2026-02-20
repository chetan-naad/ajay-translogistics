"use client"

const clients = [
  "TVS Supply Chain",
  "Godrej",
  "Manjushree Technopack",
  "Asian Paints",
  "Bosch Limited",
  "ITC Limited",
  "Wipro Enterprises",
  "Kirloskar Group",
  "Tata Chemicals",
  "Hindustan Unilever",
  "Mahindra Logistics",
  "Blue Dart Express",
  "Delhivery",
  "Larsen & Toubro",
  "Schaeffler India",
]

export function ClientMarquee() {
  return (
    <section
      className="relative overflow-hidden py-16 lg:py-20"
      style={{
        background:
          "linear-gradient(160deg, #c8d6f0 0%, #bfcfeb 30%, #c4cfe9 60%, #ccd5ee 100%)",
      }}
    >
      {/* Subtle dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(60,90,200,0.07) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            Trusted Partners
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            Powering India{"'"}s Leading Brands
          </h2>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative mt-10 overflow-hidden group">
        {/* Fade edges — match new bg */}
        <div
          className="pointer-events-none absolute left-0 top-0 z-10 h-full w-28"
          style={{
            background:
              "linear-gradient(to right, #c8d6f0, transparent)",
          }}
        />
        <div
          className="pointer-events-none absolute right-0 top-0 z-10 h-full w-28"
          style={{
            background:
              "linear-gradient(to left, #ccd5ee, transparent)",
          }}
        />

        <div className="flex animate-marquee gap-6 group-hover:[animation-play-state:paused]">
          {[...clients, ...clients].map((client, i) => (
            <div
              key={`${client}-${i}`}
              className="flex shrink-0 items-center justify-center rounded-2xl border border-white/70 bg-white/60 backdrop-blur-sm px-8 py-4 shadow-sm transition-all duration-300 hover:bg-white/90 hover:shadow-xl hover:shadow-blue-500/10 hover:scale-105"
            >
              <span className="whitespace-nowrap text-base font-bold text-slate-600 transition-colors duration-300 hover:text-blue-700">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
