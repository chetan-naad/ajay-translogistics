"use client"

import Image from "next/image"
import Link from "next/link"
import {
  MapPin,
  Radio,
  Shield,
  Wifi,
  BarChart3,
  Clock,
  ArrowRight,
  Cpu,
  ChevronLeft,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { BackToHomeFAB } from "@/components/back-to-home-fab"

const capabilities = [
  {
    icon: MapPin,
    title: "GPS-Enabled Fleet",
    description:
      "Every vehicle is equipped with advanced GPS systems providing real-time location data for complete shipment visibility.",
    highlight: "100% Coverage",
  },
  {
    icon: Radio,
    title: "Live Tracking",
    description:
      "Our live tracking portal allows clients to monitor their shipments in real-time with accurate ETA updates.",
    highlight: "Real-Time",
  },
  {
    icon: Shield,
    title: "FASTag Compliance",
    description:
      "All vehicles are FASTag-enabled, ensuring seamless toll passage and faster transit times across national highways.",
    highlight: "Toll-Free Transit",
  },
  {
    icon: Wifi,
    title: "Connected Operations",
    description:
      "Our operations center maintains constant connectivity with drivers, enabling real-time decision-making and rerouting.",
    highlight: "Always On",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description:
      "Data-driven insights help optimize routes, reduce fuel consumption, and improve delivery efficiency over time.",
    highlight: "Data-Driven",
  },
  {
    icon: Clock,
    title: "ETA Precision",
    description:
      "Machine learning models analyze traffic patterns and historical data to provide highly accurate arrival time estimates.",
    highlight: "ML-Powered",
  },
]

const fleetStats = [
  { label: "GPS Enabled", value: "100%" },
  { label: "FASTag Compliant", value: "100%" },
  { label: "Live Monitoring", value: "24/7" },
  { label: "Network Coverage", value: "Pan-India" },
]

export default function TechnologyPage() {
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
          <Image src="/images/fleet-technology.png" alt="Fleet technology" fill className="object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/70 to-slate-950" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute right-1/3 top-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-blue-700/20 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 backdrop-blur-sm">
              <Cpu className="h-3 w-3 text-blue-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-300">
                GPS · FASTag · Live Tracking
              </span>
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">Fleet & Technology</p>
            <h1 className="mt-4 max-w-3xl text-balance text-5xl font-extrabold tracking-tight text-white md:text-6xl leading-tight">
              Technology-Driven{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-white/80">
                Logistics Excellence
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              Our fleet is powered by cutting-edge technology that ensures every shipment is tracked, optimized, and delivered with precision.
            </p>
          </motion.div>
        </div>
      </section>



      {/* ── Capabilities grid ─────────────────────────────── */}
      <section
        className="relative overflow-hidden py-24 lg:py-32"
        style={{ background: "linear-gradient(160deg, #f0f4ff 0%, #e8eef8 40%, #eef2fb 70%, #f5f7ff 100%)" }}
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mb-16"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Our Technology Stack</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
              Built for Reliability
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              From GPS tracking to performance analytics, our technology infrastructure ensures reliable and efficient logistics operations.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((cap, index) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative flex flex-col rounded-3xl border border-blue-100/80 bg-white/70 backdrop-blur-sm p-8 transition-all duration-300 hover:bg-white hover:shadow-2xl hover:shadow-blue-500/8 hover:-translate-y-1"
              >
                {/* Highlight chip */}
                <span className="self-start mb-4 rounded-full bg-blue-100 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-blue-700">
                  {cap.highlight}
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-md shadow-blue-500/30 group-hover:scale-110 transition-transform">
                  <cap.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-900">{cap.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">{cap.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Fleet stats strip ─────────────────────────────── */}
      <section
        className="relative overflow-hidden py-24 lg:py-32"
        style={{ background: "linear-gradient(160deg, #d8e4f8 0%, #cfdaf4 30%, #d5dcf2 60%, #dde5f6 100%)" }}
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Our Fleet</p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
                Modern, Maintained,{" "}
                <span className="text-blue-600">Monitored</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                Our fleet consists of well-maintained vehicles equipped with the latest technology to ensure safe and timely deliveries across India.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-4">
                {fleetStats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="rounded-2xl border border-white/70 bg-white/70 backdrop-blur-sm p-6 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 transition-all"
                  >
                    <p className="text-3xl font-extrabold text-blue-600">{stat.value}</p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-widest text-slate-400">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl group"
            >
              <Image
                src="/images/ftl-transport.png"
                alt="Modern fleet of trucks"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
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
            Experience the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Difference
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-400"
          >
            See how our technology-driven approach can transform your supply chain. Get in touch for a live demo.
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
                Schedule a Demo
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
