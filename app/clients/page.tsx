"use client"

import Link from "next/link"
import { ArrowRight, Building2, Star, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { BackToHomeFAB } from "@/components/back-to-home-fab"

const clients = [
  { name: "TVS Supply Chain", sector: "Supply Chain & Logistics", description: "End-to-end supply chain management solutions provider.", featured: true },
  { name: "Godrej", sector: "Consumer Goods & Manufacturing", description: "Leading Indian multinational conglomerate.", featured: true },
  { name: "Manjushree Technopack", sector: "Packaging Solutions", description: "India's leading rigid packaging solutions company.", featured: true },
  { name: "Asian Paints", sector: "Paints & Coatings", description: "India's largest paint company with global presence.", featured: false },
  { name: "Bosch Limited", sector: "Automotive & Industrial", description: "Global technology and engineering leader.", featured: false },
  { name: "ITC Limited", sector: "FMCG & Diversified", description: "Multi-business conglomerate with diversified presence.", featured: false },
  { name: "Wipro Enterprises", sector: "Technology & Consumer Care", description: "Leading enterprise in infrastructure engineering.", featured: false },
  { name: "Kirloskar Group", sector: "Engineering & Manufacturing", description: "Indian engineering and manufacturing conglomerate.", featured: false },
  { name: "Tata Chemicals", sector: "Chemicals & Materials", description: "Global company with interests in specialty chemistry.", featured: false },
  { name: "Hindustan Unilever", sector: "FMCG", description: "India's largest fast-moving consumer goods company.", featured: false },
  { name: "Mahindra Logistics", sector: "Third Party Logistics", description: "Integrated logistics service provider.", featured: false },
  { name: "Blue Dart Express", sector: "Express Delivery", description: "South Asia's premier express air and integrated transportation company.", featured: false },
  { name: "Delhivery", sector: "E-Commerce Logistics", description: "Full-service supply chain company.", featured: false },
  { name: "Larsen & Toubro", sector: "Engineering & Construction", description: "Indian multinational engaged in technology and engineering.", featured: false },
  { name: "Schaeffler India", sector: "Automotive Components", description: "Global automotive and industrial supplier.", featured: false },
]

const sectors = ["All", "FMCG", "Automotive", "Engineering", "Logistics", "Technology"]

export default function ClientsPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-950 py-28 lg:py-36 flex items-center min-h-[50vh]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(96,165,250,0.15) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/4 top-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-blue-700/20 blur-[120px]" />
        <div aria-hidden="true" className="pointer-events-none absolute right-1/4 top-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-cyan-700/15 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Stats pills */}
            <div className="mb-8 flex flex-wrap gap-3">
              {[
                { label: "15+ Major Clients" },
                { label: "8 Industry Sectors" },
                { label: "19+ Years of Trust" },
              ].map((pill) => (
                <div key={pill.label} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-sm">
                  <Star className="h-3 w-3 text-blue-400 fill-blue-400" />
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-white/70">{pill.label}</span>
                </div>
              ))}
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">Our Clients</p>
            <h1 className="mt-4 max-w-3xl text-balance text-5xl font-extrabold tracking-tight text-white md:text-6xl leading-tight">
              Trusted by India{"'"}s{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-white/80">
                Leading Brands
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              We are proud to serve 15+ major industrial partners across diverse
              sectors, from FMCG giants to engineering leaders.
            </p>
          </motion.div>
        </div>
      </section>



      {/* ── Client grid ───────────────────────────────────── */}
      <section
        className="relative overflow-hidden py-24 lg:py-32"
        style={{ background: "linear-gradient(160deg, #f0f4ff 0%, #e8eef8 40%, #eef2fb 70%, #f5f7ff 100%)" }}
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {/* Featured clients */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 mb-6">Featured Partners</p>
            <div className="grid gap-6 sm:grid-cols-3">
              {clients.filter((c) => c.featured).map((client, i) => (
                <motion.div
                  key={client.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border-2 border-blue-200/60 bg-white/80 backdrop-blur-sm p-8 shadow-xl shadow-blue-500/8 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/15"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform">
                    <Building2 className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-900">{client.name}</h3>
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mt-1">{client.sector}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-500">{client.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* All clients grid */}
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-6 mt-12">All Partners</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {clients.filter((c) => !c.featured).map((client, index) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group flex flex-col rounded-2xl border border-blue-100/70 bg-white/70 backdrop-blur-sm p-6 transition-all hover:bg-white hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/8 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 group-hover:bg-blue-600 transition-colors">
                    <Building2 className="h-5 w-5 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{client.name}</h3>
                    <p className="text-xs font-medium text-blue-600">{client.sector}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">{client.description}</p>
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
            Join Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Growing Network
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-400"
          >
            Become a part of our trusted clientele and experience logistics services built for reliability and scale.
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
                Partner With Us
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
