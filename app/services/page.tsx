"use client"

import Image from "next/image"
import Link from "next/link"
import {
  Truck,
  RotateCcw,
  Container,
  Briefcase,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Award,
  ChevronLeft,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { BackToHomeFAB } from "@/components/back-to-home-fab"

const services = [
  {
    id: "ftl",
    icon: Truck,
    title: "Full Truck Load (FTL) Transport",
    description:
      "Our flagship service offers dedicated truck capacity for your shipments. With our extensive fleet and pan-India network, we ensure your full truck load reaches its destination safely and on time.",
    features: [
      "Dedicated truck allocation for every shipment",
      "Pan-India coverage with optimized routing",
      "Competitive pricing for bulk cargo",
      "Real-time shipment tracking",
      "On-time delivery guarantee",
    ],
    image: "/images/ftl-transport.png",
    badge: "Most Popular",
  },
  {
    id: "round-trip",
    icon: RotateCcw,
    title: "One-way & Round-trip Logistics",
    description:
      "Flexible transportation solutions for both one-way and round-trip requirements. We optimize routes to ensure cost-effective and timely deliveries regardless of direction.",
    features: [
      "Flexible scheduling for one-way or return trips",
      "Route optimization for minimal transit time",
      "Cost-effective pricing models",
      "Reliable pickup and delivery windows",
      "Multi-point delivery coordination",
    ],
    image: "/images/round-trip-logistics.png",
    badge: null,
  },
  {
    id: "containerized",
    icon: Container,
    title: "Containerized & Secured Delivery",
    description:
      "For cargo that demands extra protection, our containerized delivery service ensures your goods are sealed, secured, and delivered in pristine condition throughout transit.",
    features: [
      "Sealed containers for maximum protection",
      "Temperature-sensitive cargo handling",
      "Insurance coverage available",
      "Tamper-proof logistics chain",
      "Specialized handling for fragile goods",
    ],
    image: "/images/services-container.png",
    badge: null,
  },
  {
    id: "b2b",
    icon: Briefcase,
    title: "Custom B2B Solutions",
    description:
      "Every business is unique. We design bespoke logistics solutions tailored to your specific supply chain requirements, volume, and operational needs.",
    features: [
      "Dedicated account managers",
      "Custom SLA agreements",
      "Scalable fleet allocation",
      "Integrated supply chain solutions",
      "Monthly performance reporting",
    ],
    image: "/images/about-office.png",
    badge: "Enterprise",
  },
]

const trustBadges = [
  { icon: ShieldCheck, label: "ISO Compliant" },
  { icon: Award, label: "19+ Years Trust" },
  { icon: Clock, label: "On-Time Delivery" },
]

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-950 py-28 lg:py-36 flex items-center min-h-[55vh]">
        {/* Dot-grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(96,165,250,0.15) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Photo overlay */}
        <div className="absolute inset-0 z-0">
          <Image src="/images/hero-logistics.png" alt="Services" fill className="object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/70 to-slate-950" />
        </div>
        {/* Blue glow */}
        <div aria-hidden="true" className="pointer-events-none absolute left-1/3 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-blue-700/20 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Live chip */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-300">
                4 Service Categories · Pan India
              </span>
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">Our Services</p>
            <h1 className="mt-4 max-w-3xl text-balance text-5xl font-extrabold tracking-tight text-white md:text-6xl leading-tight">
              Logistics Solutions{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-white/80">
                Built for Scale
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-slate-300">
              From single shipments to enterprise-scale supply chains, we deliver dependable
              logistics services tailored to Indian industry.
            </p>
          </motion.div>
        </div>
      </section>


      {/* ── Service blocks ────────────────────────────────── */}
      {services.map((service, index) => {
        const gradients = [
          "linear-gradient(160deg, #f0f4ff 0%, #e8eef8 40%, #eef2fb 70%, #f5f7ff 100%)",
          "linear-gradient(160deg, #e8eef8 0%, #dde5f5 35%, #e2e9f7 65%, #edf1fa 100%)",
          "linear-gradient(160deg, #d8e4f8 0%, #cfdaf4 30%, #d5dcf2 60%, #dde5f6 100%)",
          "linear-gradient(160deg, #c8d6f0 0%, #bfcfeb 30%, #c4cfe9 60%, #ccd5ee 100%)",
        ]
        return (
          <section
            key={service.id}
            id={service.id}
            className="relative overflow-hidden py-24 lg:py-32"
            style={{ background: gradients[index % gradients.length] }}
          >
            <div className="mx-auto max-w-7xl px-4 lg:px-8">
              <div
                className={`grid items-center gap-16 lg:grid-cols-2`}
              >
                {/* Image */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-slate-200 group ${index % 2 !== 0 ? "lg:order-2" : ""}`}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Badge */}
                  {service.badge && (
                    <div className="absolute top-4 left-4 rounded-full bg-blue-600 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-lg">
                      {service.badge}
                    </div>
                  )}
                </motion.div>

                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className={index % 2 !== 0 ? "lg:order-1" : ""}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-500/30">
                    <service.icon className="h-7 w-7 text-white" />
                  </div>
                  <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                  <ul className="mt-8 flex flex-col gap-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600">
                          <CheckCircle2 className="h-3 w-3 text-white" />
                        </div>
                        <span className="text-base text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="mt-10 h-12 rounded-full px-8 bg-slate-900 hover:bg-blue-600 transition-colors gap-2" size="lg">
                    <Link href="/contact">
                      Request Information
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
              </div>
            </div>
          </section>
        )
      })}

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-950 py-24 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(96,165,250,0.18) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-blue-600/20 blur-[100px]" />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex flex-wrap items-center justify-center gap-3"
          >
            {trustBadges.map((b) => (
              <div key={b.label} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5">
                <b.icon className="h-3.5 w-3.5 text-blue-400" />
                <span className="text-[11px] font-semibold uppercase tracking-widest text-white/70">{b.label}</span>
              </div>
            ))}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-balance text-3xl font-extrabold text-white md:text-5xl"
          >
            Need a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Custom Solution?
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-400"
          >
            Tell us about your logistics requirements and our team will design a solution that fits your business perfectly.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Button asChild size="lg" className="h-14 gap-2 rounded-full bg-blue-600 px-10 font-semibold text-white shadow-xl shadow-blue-600/30 hover:bg-blue-500 hover:scale-105 active:scale-95 transition-all">
              <Link href="/contact">
                Contact Our Team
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
