"use client"

import Link from "next/link"
import { ArrowRight, Phone, ShieldCheck, Award, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

const badges = [
  { icon: ShieldCheck, label: "ISO Compliant" },
  { icon: Award, label: "19+ Years Trust" },
  { icon: Clock, label: "On-Time Delivery" },
]

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 lg:py-28">
      {/* Dot grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(96,165,250,0.18) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* Top gradient fade */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-950 to-transparent" />
      {/* Bottom gradient fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950 to-transparent" />
      {/* Blue glow orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center lg:px-8">
        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex flex-wrap items-center justify-center gap-3"
        >
          {badges.map((b) => (
            <div
              key={b.label}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-sm"
            >
              <b.icon className="h-3.5 w-3.5 text-blue-400" />
              <span className="text-[11px] font-semibold uppercase tracking-widest text-white/70">
                {b.label}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-balance text-3xl font-extrabold text-white md:text-5xl leading-tight"
        >
          Ready to{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
            Streamline
          </span>{" "}
          Your Logistics?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-slate-400"
        >
          Partner with Ajay Translogistics for dependable, efficient, and cost-effective transportation solutions across India.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            asChild
            size="lg"
            className="h-14 gap-2 rounded-full bg-blue-600 px-10 text-base font-semibold text-white shadow-xl shadow-blue-600/30 hover:bg-blue-500 hover:scale-105 active:scale-95 transition-all"
          >
            <Link href="/contact">
              Get a Free Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-14 gap-2 rounded-full border-white/20 bg-white/5 px-10 text-base font-semibold text-white backdrop-blur-md hover:bg-white/10 hover:text-white hover:border-white/40 transition-all"
          >
            <a href="tel:+919845067621">
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
