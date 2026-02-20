"use client"

import { motion } from "framer-motion"
import { ClipboardList, Radar, PackageCheck } from "lucide-react"

const steps = [
    {
        number: "01",
        icon: ClipboardList,
        title: "Book",
        description: "Submit your shipment requirements via our online form or a quick phone call. We handle the rest.",
    },
    {
        number: "02",
        icon: Radar,
        title: "Track",
        description: "Our GPS-enabled fleet gives you real-time visibility of your cargo at every point in transit.",
    },
    {
        number: "03",
        icon: PackageCheck,
        title: "Deliver",
        description: "On-time, damage-free delivery with digital proof of delivery — guaranteed.",
    },
]

export function HowItWorks() {
    return (
        <section
            className="relative overflow-hidden py-20 lg:py-28"
            style={{
                background:
                    "linear-gradient(160deg, #e8eef8 0%, #dde5f5 35%, #e2e9f7 65%, #edf1fa 100%)",
            }}
        >
            <div className="mx-auto max-w-7xl px-4 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                    className="text-center max-w-2xl mx-auto"
                >
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                        Simple Process
                    </p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                        How It Works
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                        From booking to delivery — our streamlined process ensures your cargo moves without friction.
                    </p>
                </motion.div>

                {/* Steps */}
                <div className="relative mt-16">
                    {/* Connecting dashed line (desktop only) */}
                    <div
                        aria-hidden="true"
                        className="absolute top-10 left-[calc(16%+2rem)] right-[calc(16%+2rem)] hidden lg:block"
                    >
                        <svg width="100%" height="2" className="overflow-visible">
                            <line
                                x1="0"
                                y1="1"
                                x2="100%"
                                y2="1"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeDasharray="8 6"
                                className="text-blue-200 dark:text-blue-900"
                            />
                            {/* Animated travelling dot */}
                            <circle r="5" cy="1" fill="oklch(0.55 0.18 250)">
                                <animateMotion
                                    dur="3s"
                                    repeatCount="indefinite"
                                    path="M 0 0 H 100%"
                                >
                                    <mpath />
                                </animateMotion>
                            </circle>
                        </svg>
                    </div>

                    <div className="grid gap-10 lg:grid-cols-3">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.number}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{
                                    delay: index * 0.15,
                                    duration: 0.6,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                                className="group relative flex flex-col items-center text-center"
                            >
                                {/* Number badge */}
                                <div className="relative mb-6">
                                    <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-blue-100 bg-white shadow-xl shadow-blue-500/10 dark:border-blue-900 dark:bg-slate-900 transition-all duration-300 group-hover:border-blue-400 group-hover:shadow-blue-500/20">
                                        <step.icon className="h-8 w-8 text-blue-500" />
                                    </div>
                                    {/* Step number chip */}
                                    <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-[10px] font-extrabold text-white shadow-lg">
                                        {step.number.replace("0", "")}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-foreground group-hover:text-blue-600 transition-colors">
                                    {step.title}
                                </h3>
                                <p className="mt-3 text-sm leading-relaxed text-muted-foreground max-w-xs">
                                    {step.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
