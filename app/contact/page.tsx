"use client"

import { useState } from "react"
import { Phone, Mail, MapPin, Clock, Send, Truck, MessageCircle, ChevronLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { motion, AnimatePresence } from "framer-motion"
import { BackToHomeFAB } from "@/components/back-to-home-fab"

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    lines: [
      { label: "Harisha K", value: "9845067621", href: "tel:+919845067621" },
      { label: "Arun Kumar K", value: "9845661649", href: "tel:+919845661649" },
    ],
  },
  {
    icon: Mail,
    title: "Email",
    lines: [
      { label: "General Inquiries", value: "ajaytranslogistics@outlook.com", href: "mailto:ajaytranslogistics@outlook.com" },
    ],
  },
  {
    icon: MapPin,
    title: "Office",
    lines: [
      { label: "Head Office", value: "Bangalore, Karnataka, India", href: undefined },
    ],
  },
  {
    icon: Clock,
    title: "Business Hours",
    lines: [
      { label: "Mon – Sat", value: "9:00 AM – 6:00 PM", href: undefined },
      { label: "Sunday", value: "Closed", href: undefined },
    ],
  },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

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
        <div aria-hidden="true" className="pointer-events-none absolute left-1/3 top-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-blue-700/20 blur-[120px]" />
        <div aria-hidden="true" className="pointer-events-none absolute right-1/4 bottom-0 h-64 w-64 rounded-full bg-cyan-700/15 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Response-time chip */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-1.5 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-green-300">
                Typically replies within 24 hours
              </span>
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">Contact Us</p>
            <h1 className="mt-4 max-w-3xl text-balance text-5xl font-extrabold tracking-tight text-white md:text-6xl leading-tight">
              Let{"'"}s Discuss Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-white/80">
                Logistics Needs
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Reach out for a free quote, service inquiry, or to discuss custom B2B transportation solutions.
            </p>

            {/* Quick-action buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="tel:+919845067621"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/15 hover:border-white/30"
              >
                <Phone className="h-4 w-4 text-blue-400" />
                Call Now
              </a>
              <a
                href="https://wa.me/919845067621?text=Hello%2C%20I%27d%20like%20a%20logistics%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-5 py-2.5 text-sm font-semibold text-green-300 backdrop-blur-sm transition-all hover:bg-green-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>



      {/* ── Contact cards + Form ──────────────────────────── */}
      <section
        className="relative overflow-hidden py-24 lg:py-32"
        style={{ background: "linear-gradient(160deg, #f0f4ff 0%, #e8eef8 40%, #eef2fb 70%, #f5f7ff 100%)" }}
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">

            {/* Left — contact info */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-2 flex flex-col gap-6"
            >
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Get in Touch</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">We respond to all inquiries within 24 hours.</p>
              </div>

              {contactInfo.map((item) => (
                <div key={item.title} className="group flex gap-4 rounded-2xl border border-blue-100/80 bg-white/70 backdrop-blur-sm p-5 transition-all hover:bg-white hover:shadow-xl hover:shadow-blue-500/8">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-md shadow-blue-500/30 group-hover:scale-110 transition-transform">
                    <item.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                    <div className="mt-1 flex flex-col gap-1">
                      {item.lines.map((line) => (
                        <div key={line.value} className="text-sm text-slate-500">
                          <span className="text-slate-400">{line.label}: </span>
                          {line.href ? (
                            <a href={line.href} className="font-semibold text-blue-600 hover:underline">{line.value}</a>
                          ) : (
                            <span className="font-medium">{line.value}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Right — form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-3"
            >
              <div className="rounded-3xl border border-blue-100/80 bg-white/80 backdrop-blur-sm p-8 shadow-2xl shadow-blue-500/8">
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900">Request a Quote</h2>
                <p className="mt-1 text-sm text-slate-500">Fill in the details below and we{"'"}ll get back to you shortly.</p>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-8 flex flex-col items-center rounded-2xl bg-blue-50 py-14 text-center"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 shadow-xl shadow-blue-500/30">
                        <Send className="h-7 w-7 text-white" />
                      </div>
                      <h3 className="mt-4 text-xl font-bold text-slate-900">Thank You!</h3>
                      <p className="mt-2 max-w-sm text-sm text-slate-500">
                        Your inquiry has been received. Our team will contact you within 24 hours.
                      </p>
                      <Button variant="outline" className="mt-6 rounded-full" onClick={() => setSubmitted(false)}>
                        Send Another Inquiry
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="mt-6 flex flex-col gap-5"
                    >
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="flex flex-col gap-2">
                          <Label htmlFor="name">Full Name</Label>
                          <Input id="name" name="name" placeholder="Your full name" required className="rounded-xl" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <Label htmlFor="company">Company</Label>
                          <Input id="company" name="company" placeholder="Company name" className="rounded-xl" />
                        </div>
                      </div>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="flex flex-col gap-2">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" name="email" type="email" placeholder="you@company.com" required className="rounded-xl" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <Label htmlFor="phone">Phone</Label>
                          <Input id="phone" name="phone" type="tel" placeholder="+91 XXXXX XXXXX" required className="rounded-xl" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="route">Route (Origin – Destination)</Label>
                        <Input id="route" name="route" placeholder="e.g. Bangalore – Mumbai" className="rounded-xl" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea id="message" name="message" placeholder="Describe your logistics requirements..." rows={4} required className="rounded-xl" />
                      </div>
                      <Button type="submit" size="lg" className="gap-2 rounded-full bg-blue-600 hover:bg-blue-500 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-blue-600/20">
                        <Truck className="h-4 w-4" />
                        Submit Inquiry
                      </Button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Tracking portal strip ─────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-950 py-20 lg:py-28">
        {/* Dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(96,165,250,0.18) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Glow orb */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-blue-600/20 blur-[100px]"
        />
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center lg:px-8">
          {/* Live chip */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-green-300">
              Live Tracking · Available 24/7
            </span>
          </div>

          <h2 className="text-balance text-3xl font-extrabold text-white md:text-4xl">
            Track Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Shipment
            </span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400">
            Use our live tracking portal to monitor your cargo in real-time. Contact your account manager for tracking credentials.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:+919845067621"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-xl shadow-blue-600/30 hover:bg-blue-500 hover:scale-105 active:scale-95 transition-all"
            >
              <Phone className="h-4 w-4" />
              Call for Tracking Access
            </a>
          </div>
        </div>
      </section>
      <BackToHomeFAB />
    </>
  )
}
