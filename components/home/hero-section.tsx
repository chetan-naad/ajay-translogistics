"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useEffect, useState } from "react"

/* ── Count-up hook ──────────────────────────────────────── */
function useCountUp(target: number, duration = 1800, delay = 600) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    let start = 0
    const timer = setTimeout(() => {
      const step = Math.ceil(target / (duration / 16))
      const interval = setInterval(() => {
        start += step
        if (start >= target) {
          setValue(target)
          clearInterval(interval)
        } else {
          setValue(start)
        }
      }, 16)
      return () => clearInterval(interval)
    }, delay)
    return () => clearTimeout(timer)
  }, [target, duration, delay])
  return value
}

/* ── Route network SVG ──────────────────────────────────── */
function RoutePulseNetwork() {
  // 12 "city" nodes scattered across the canvas
  const nodes = [
    { cx: 30, cy: 25, delay: 0 },
    { cx: 72, cy: 15, delay: 0.4 },
    { cx: 55, cy: 45, delay: 0.8 },
    { cx: 20, cy: 60, delay: 0.2 },
    { cx: 80, cy: 55, delay: 1.0 },
    { cx: 45, cy: 70, delay: 0.6 },
    { cx: 65, cy: 80, delay: 1.2 },
    { cx: 15, cy: 80, delay: 0.9 },
    { cx: 88, cy: 30, delay: 0.5 },
    { cx: 38, cy: 35, delay: 0.3 },
    { cx: 60, cy: 20, delay: 1.4 },
    { cx: 25, cy: 45, delay: 0.7 },
  ]
  // edges between adjacent nodes
  const edges = [
    [0, 2], [0, 3], [1, 2], [1, 8], [2, 4], [2, 5],
    [3, 7], [3, 11], [4, 6], [5, 6], [5, 7], [9, 2],
    [9, 11], [10, 1], [10, 9], [8, 4],
  ]

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full opacity-20"
      aria-hidden="true"
    >
      {/* Edges */}
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].cx} y1={nodes[a].cy}
          x2={nodes[b].cx} y2={nodes[b].cy}
          stroke="rgba(96,165,250,0.5)"
          strokeWidth="0.3"
        />
      ))}
      {/* Nodes with CSS pulse */}
      {nodes.map((n, i) => (
        <g key={i}>
          {/* Outer glow ring */}
          <circle
            cx={n.cx} cy={n.cy}
            fill="none"
            stroke="rgba(96,165,250,0.6)"
            strokeWidth="0.4"
          >
            <animate
              attributeName="r"
              values="2;5;2"
              dur="3s"
              begin={`${n.delay}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.8;0;0.8"
              dur="3s"
              begin={`${n.delay}s`}
              repeatCount="indefinite"
            />
          </circle>
          {/* Core dot */}
          <circle cx={n.cx} cy={n.cy} r="1.2" fill="rgba(147,197,253,0.9)" />
        </g>
      ))}
      {/* Travelling packet along a route */}
      <circle r="1.5" fill="#60a5fa">
        <animateMotion dur="5s" repeatCount="indefinite" rotate="auto">
          <mpath xlinkHref="#route-path" />
        </animateMotion>
      </circle>
      <path
        id="route-path"
        d={`M ${nodes[0].cx} ${nodes[0].cy}
            L ${nodes[2].cx} ${nodes[2].cy}
            L ${nodes[5].cx} ${nodes[5].cy}
            L ${nodes[6].cx} ${nodes[6].cy}
            L ${nodes[4].cx} ${nodes[4].cy}
            L ${nodes[8].cx} ${nodes[8].cy}
            L ${nodes[1].cx} ${nodes[1].cy}
            L ${nodes[10].cx} ${nodes[10].cy}
            L ${nodes[9].cx} ${nodes[9].cy}
            L ${nodes[0].cx} ${nodes[0].cy}`}
        fill="none"
        stroke="none"
      />
    </svg>
  )
}

/* ── Main Component ─────────────────────────────────────── */
export function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  // Network fades in as user scrolls — hidden at top, visible from 15% → 40%
  const networkOpacity = useTransform(scrollYProgress, [0, 0.15, 0.40], [0, 0, 1])

  // Count-up values
  const years = useCountUp(19, 1400, 700)
  const clients = useCountUp(15, 1200, 900)

  return (
    <section ref={ref} className="relative overflow-hidden bg-slate-950 min-h-[85vh] py-20 lg:py-32 flex items-center">
      {/* Background image with parallax */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <Image
          src="/images/hero-logistics.png"
          alt="Ajay Translogistics fleet at distribution center"
          fill
          className="object-cover opacity-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/15 to-slate-950/10 lg:bg-gradient-to-r lg:from-slate-950/20 lg:via-slate-950/15 lg:to-slate-900/10" />
      </motion.div>

      {/* Route pulse network — fades in on scroll */}
      <motion.div
        style={{ opacity: networkOpacity }}
        className="absolute inset-0 z-[1] pointer-events-none"
      >
        <RoutePulseNetwork />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            {/* Live indicator chip */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mb-6 flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-1.5 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-green-300">
                19+ Active Routes · Pan India
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mb-6 text-[10px] font-bold uppercase tracking-[0.5em] text-blue-400"
            >
              Trusted Since 2006
            </motion.p>
            <h1 className="max-w-4xl text-balance font-sans text-3xl font-extrabold leading-[1.3] tracking-tight text-white md:text-5xl lg:text-6xl">
              India{"'"}s Reliable <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-white/90">
                Full Truck Load
              </span>{" "}
              Partner
            </h1>
            <p className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-slate-400 md:text-lg/relaxed">
              19+ years of logistics expertise delivering quality, security, and scalability across the subcontinent. Tailored FTL solutions designed for your mission-critical cargo.
            </p>
          </motion.div>

          {/* Stats strip with count-up */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="mt-16"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 rounded-3xl border border-white/10 bg-white/[0.03] p-6 lg:px-12 lg:py-8 backdrop-blur-2xl shadow-2xl"
            >
              <div className="text-center">
                <p className="text-2xl font-extrabold text-white md:text-3xl tracking-tight tabular-nums">
                  {years}+
                </p>
                <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.15em] text-blue-400/60">Years Experience</p>
              </div>
              <div className="h-10 w-px bg-white/10 hidden sm:block" />
              <div className="text-center">
                <p className="text-2xl font-extrabold text-white md:text-3xl tracking-tight">
                  {"Rs."}15Cr+
                </p>
                <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.15em] text-blue-400/60">Annual Turnover</p>
              </div>
              <div className="h-10 w-px bg-white/10 hidden sm:block" />
              <div className="text-center">
                <p className="text-2xl font-extrabold text-white md:text-3xl tracking-tight tabular-nums">
                  {clients}+
                </p>
                <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.15em] text-blue-400/60">Major Clients</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-4"
          >
            <Button
              asChild
              size="lg"
              className="h-14 gap-3 bg-blue-600 text-white hover:bg-blue-500 border-none rounded-full px-10 text-base font-semibold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-blue-600/30"
            >
              <Link href="/contact">
                Request a Quote
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-14 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white rounded-full px-10 text-base font-semibold backdrop-blur-md transition-all hover:border-white/40"
            >
              <Link href="/services">Explore Services</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
