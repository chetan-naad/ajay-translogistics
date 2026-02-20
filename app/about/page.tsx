"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Users, Award, TrendingUp, Shield, Phone, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { BackToHomeFAB } from "@/components/back-to-home-fab"

const milestones = [
  {
    year: "2006",
    title: "Company Founded",
    description: "Started as a proprietorship firm with a vision to redefine logistics in India.",
    color: "from-blue-500 to-blue-700",
  },
  {
    year: "2015",
    title: "Fleet Expansion",
    description: "Grew fleet to 50+ GPS-enabled vehicles serving major industrial corridors.",
    color: "from-indigo-500 to-blue-600",
  },
  {
    year: "2020",
    title: "Technology Integration",
    description: "Implemented advanced GPS tracking, FASTag, and real-time monitoring systems.",
    color: "from-blue-600 to-cyan-600",
  },
  {
    year: "2025",
    title: "Private Limited",
    description: "Incorporated as Ajay Translogistics Private Limited (CIN: U52219KA2025PTC189613).",
    color: "from-cyan-500 to-blue-500",
  },
]

const values = [
  {
    icon: Shield,
    title: "Reliability",
    description: "On-time delivery commitments backed by 19+ years of proven track record.",
  },
  {
    icon: Users,
    title: "Partnership",
    description: "We treat every client as a long-term partner, not just a transaction.",
  },
  {
    icon: TrendingUp,
    title: "Growth-Oriented",
    description: "Continuously investing in technology and fleet to serve you better.",
  },
  {
    icon: Award,
    title: "Quality First",
    description: "Our motto 'Beyond Satisfaction' drives everything we do, every day.",
  },
]

const directors = [
  { name: "Harisha K", role: "Director", phone: "9845067621" },
  { name: "Arun Kumar K", role: "Director", phone: "9845661649" },
]

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-950 py-28 lg:py-36 flex items-center min-h-[55vh]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(96,165,250,0.15) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute inset-0 z-0">
          <Image src="/images/about-office.png" alt="Ajay Translogistics office" fill className="object-cover opacity-50" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/70 to-slate-950/40" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute left-1/3 bottom-0 h-80 w-80 rounded-full bg-blue-700/20 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-300">
                Established 2006 · Bangalore, India
              </span>
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">About Us</p>
            <h1 className="mt-4 max-w-3xl text-balance text-5xl font-extrabold tracking-tight text-white md:text-6xl leading-tight">
              Driving India{"'"}s Logistics{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-white/80">
                Forward Since 2006
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Ajay Translogistics Pvt Ltd is one of India{"'"}s trusted Full Truck Load logistics providers, serving major enterprises across the country.
            </p>
          </motion.div>
        </div>
      </section>



      {/* ── Values ────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden py-24 lg:py-32"
        style={{ background: "linear-gradient(160deg, #f0f4ff 0%, #e8eef8 40%, #eef2fb 70%, #f5f7ff 100%)" }}
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl text-center mx-auto mb-16"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Our Values</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">What Defines Us</h2>
          </motion.div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group flex flex-col rounded-3xl border border-blue-100/80 bg-white/70 backdrop-blur-sm p-8 transition-all hover:bg-white hover:shadow-2xl hover:shadow-blue-500/8 hover:-translate-y-1"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform">
                  <value.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ──────────────────────────────────────── */}
      <section
        className="relative overflow-hidden py-24 lg:py-32"
        style={{ background: "linear-gradient(160deg, #d8e4f8 0%, #cfdaf4 30%, #d5dcf2 60%, #dde5f6 100%)" }}
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mb-16"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Our Journey</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">Key Milestones</h2>
          </motion.div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative flex flex-col rounded-3xl bg-white/70 backdrop-blur-sm p-8 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all hover:-translate-y-1"
              >
                {/* Year badge */}
                <div className={`mb-4 self-start rounded-full bg-gradient-to-r ${item.color} px-4 py-1.5 text-sm font-extrabold text-white shadow-md`}>
                  {item.year}
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Directors ─────────────────────────────────────── */}
      <section
        className="relative overflow-hidden py-24 lg:py-32"
        style={{ background: "linear-gradient(160deg, #c8d6f0 0%, #bfcfeb 30%, #c4cfe9 60%, #ccd5ee 100%)" }}
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mb-16 text-center mx-auto"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Leadership</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">Meet the Directors</h2>
          </motion.div>
          <div className="flex flex-wrap gap-8 justify-center">
            {directors.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group flex flex-col items-center rounded-3xl border border-blue-100/80 bg-white/60 backdrop-blur-sm p-10 text-center transition-all hover:bg-white hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1 w-full max-w-xs"
              >
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-2xl shadow-blue-500/30 group-hover:scale-110 transition-transform">
                  <span className="text-3xl font-extrabold">
                    {person.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-slate-900">{person.name}</h3>
                <p className="text-sm font-bold uppercase tracking-widest text-blue-600 mt-1">{person.role}</p>
                <a
                  href={`tel:+91${person.phone}`}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-blue-600 hover:shadow-blue-600/30"
                >
                  <Phone className="h-4 w-4" />
                  {person.phone}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-950 py-24 lg:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(96,165,250,0.18) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-balance text-3xl font-extrabold text-white md:text-5xl"
          >
            Partner{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              With Us
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-400"
          >
            Join 15+ leading enterprises that trust Ajay Translogistics for their supply chain needs.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-10"
          >
            <Button asChild size="lg" className="h-14 gap-2 rounded-full bg-blue-600 px-10 font-semibold text-white shadow-xl shadow-blue-600/30 hover:bg-blue-500 hover:scale-105 transition-all">
              <Link href="/contact">
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
      <BackToHomeFAB />
    </>
  )
}
