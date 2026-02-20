"use client"

import { motion } from "framer-motion"

export function WhatsAppFAB() {
    const phone = "919845067621"
    const message = encodeURIComponent("Hello, I'd like to get a logistics quote from Ajay Translogistics.")
    const href = `https://wa.me/${phone}?text=${message}`

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center"
        >
            {/* Pulsing ring */}
            <span
                aria-hidden="true"
                className="animate-wa-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-70"
            />
            {/* Button */}
            <motion.div
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.92 }}
                className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-2xl shadow-green-500/40"
            >
                {/* WhatsApp SVG icon */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    className="h-7 w-7 fill-white"
                    aria-hidden="true"
                >
                    <path d="M16.003 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.354.617 4.595 1.7 6.546L2.667 29.333l6.944-1.67A13.28 13.28 0 0016.003 29.333c7.364 0 13.33-5.97 13.33-13.333S23.367 2.667 16.003 2.667zm0 24c-2.09 0-4.05-.572-5.734-1.567l-.41-.245-4.123.993.996-4.015-.27-.425A10.614 10.614 0 015.333 16c0-5.882 4.788-10.667 10.67-10.667S26.667 10.118 26.667 16 21.885 26.667 16.003 26.667zm5.83-7.977c-.32-.16-1.893-.934-2.187-1.04-.293-.107-.507-.16-.72.16-.215.32-.83 1.04-.015 1.253-.198.266-.4.293-.72.133-.32-.16-1.35-.498-2.572-1.587a9.64 9.64 0 01-1.78-2.217c-.187-.32-.02-.493.14-.652.145-.144.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.733-.986-2.373-.26-.623-.523-.538-.72-.548l-.614-.01c-.213 0-.56.08-.854.4-.293.32-1.12 1.093-1.12 2.666s1.147 3.094 1.307 3.307c.16.213 2.266 3.48 5.493 4.747.768.333 1.368.533 1.834.68.77.246 1.472.212 2.027.128.618-.093 1.893-.773 2.16-1.52.267-.747.267-1.387.187-1.52-.08-.133-.293-.213-.613-.373z" />
                </svg>
            </motion.div>
        </a>
    )
}
