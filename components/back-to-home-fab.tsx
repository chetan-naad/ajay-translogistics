"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Home } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export function BackToHomeFAB() {
    const [visible, setVisible] = useState(false)
    const [onRight, setOnRight] = useState(true) // default right side

    useEffect(() => {
        // Show/hide based on scroll
        const handleScroll = () => {
            setVisible(window.scrollY > 200)
        }

        // Track which half of screen the cursor is in
        const handleMouseMove = (e: MouseEvent) => {
            setOnRight(e.clientX > window.innerWidth / 2)
        }

        window.addEventListener("scroll", handleScroll, { passive: true })
        window.addEventListener("mousemove", handleMouseMove, { passive: true })
        return () => {
            window.removeEventListener("scroll", handleScroll)
            window.removeEventListener("mousemove", handleMouseMove)
        }
    }, [])

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key={onRight ? "right" : "left"}
                    initial={{ opacity: 0, scale: 0.7, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.7, y: 20 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className={`fixed bottom-6 z-50 ${onRight ? "right-6" : "left-6"}`}
                >
                    <Link
                        href="/"
                        className="group flex items-center gap-2 rounded-full bg-slate-900/90 px-5 py-3 text-sm font-semibold text-white shadow-2xl shadow-black/40 ring-1 ring-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-blue-600 hover:ring-blue-500/40 hover:shadow-blue-600/30 hover:scale-105 active:scale-95"
                    >
                        <Home className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                        <span>Back to Home</span>
                    </Link>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
