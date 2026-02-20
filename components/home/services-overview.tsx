"use client"

import { Truck, RotateCcw, Container, Briefcase, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

const services = [
  {
    icon: Truck,
    title: "Full Truck Load (FTL)",
    description:
      "Dedicated truck capacity for your shipments across India with guaranteed delivery timelines.",
    href: "/services#ftl",
  },
  {
    icon: RotateCcw,
    title: "One-way & Round-trip",
    description:
      "Flexible one-way and round-trip logistics tailored to your supply chain requirements.",
    href: "/services#round-trip",
  },
  {
    icon: Container,
    title: "Containerized Delivery",
    description:
      "Secure containerized transport ensuring your cargo arrives in pristine condition.",
    href: "/services#containerized",
  },
  {
    icon: Briefcase,
    title: "Custom B2B Solutions",
    description:
      "Bespoke logistics solutions designed around your business operations and scale.",
    href: "/services#b2b",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeInOut" as const,
    },
  },
}

export function ServicesOverview() {
  return (
    <section
      className="relative overflow-hidden py-20 lg:py-28"
      style={{
        background:
          "linear-gradient(160deg, #f0f4ff 0%, #e8eef8 40%, #eef2fb 70%, #f5f7ff 100%)",
      }}
    >
      {/* Subtle dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(96,130,250,0.07) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              What We Offer
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Comprehensive Logistics Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              From full truck load transport to custom B2B solutions, we provide end-to-end logistics services designed for reliability and efficiency.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants}>
              <Link
                href={service.href}
                className="group flex h-full flex-col rounded-2xl border border-blue-100/80 bg-white/80 backdrop-blur-sm p-8 transition-all hover:border-blue-400/40 hover:shadow-2xl hover:shadow-blue-500/8 hover:-translate-y-1"
              >
                <motion.div
                  className="flex h-full flex-col"
                  whileHover={{ y: -4 }}
                  transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.4 }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 transition-all group-hover:bg-blue-600 group-hover:shadow-lg group-hover:shadow-blue-500/30">
                    <service.icon className="h-6 w-6 text-blue-600 transition-colors group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-500">
                    {service.description}
                  </p>
                  <div className="mt-6 flex items-center text-sm font-bold text-blue-600">
                    <span>Learn more</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
