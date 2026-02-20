"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, MapPin, Radio, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

const features = [
  {
    icon: MapPin,
    title: "GPS-Enabled Fleet",
    description: "Every vehicle in our fleet is equipped with real-time GPS tracking for complete shipment visibility.",
  },
  {
    icon: Radio,
    title: "Live Route Monitoring",
    description: "Track your cargo in real-time with our advanced route monitoring and live status updates.",
  },
  {
    icon: Shield,
    title: "FASTag Compliant",
    description: "FASTag-enabled vehicles ensure seamless toll passage and faster delivery across highways.",
  },
]

export function TechHighlight() {
  return (
    <section
      className="relative overflow-hidden py-20 lg:py-28"
      style={{
        background:
          "linear-gradient(160deg, #d8e4f8 0%, #cfdaf4 30%, #d5dcf2 60%, #dde5f6 100%)",
      }}
    >
      {/* Subtle dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(79,112,230,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-blue-900/15"
          >
            <Image
              src="/images/fleet-technology.png"
              alt="GPS-enabled fleet technology"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay"></div>
          </motion.div>

          {/* Content */}
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                Fleet & Technology
              </p>
              <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                Modern Fleet, <br /><span className="text-blue-600">Advanced Tracking</span>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                Our technology-driven approach ensures every shipment is tracked, optimized, and delivered with precision across the subcontinent.
              </p>

              <div className="mt-10 flex flex-col gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    className="group flex gap-5 rounded-2xl border border-white/60 bg-white/50 backdrop-blur-sm p-5 transition-all hover:bg-white/80 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-0.5"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all group-hover:shadow-lg group-hover:shadow-blue-500/30">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Button asChild className="group mt-10 h-12 gap-2 w-fit rounded-full bg-slate-900 px-8 text-white transition-all hover:bg-blue-600 hover:gap-3" size="lg">
                <Link href="/technology">
                  Explore Technology
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
