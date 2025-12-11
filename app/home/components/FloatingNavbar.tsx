"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Mail, BookOpen, ArrowRight, Sparkles } from "lucide-react";
import styles from "./FloatingNavbar.module.css";

const navItems = [
    { name: "Home", url: "/home", icon: Home },
    { name: "Blog", url: "blog", icon: BookOpen },
    { name: "Contact", url: "contact", icon: Mail },
];

export default function FloatingNavbar() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <div className="fixed top-8 inset-x-0 mx-auto z-[99999] flex justify-center items-center pointer-events-none">
            <motion.div
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="pointer-events-auto relative group"
            >
                {/* Glowing Aura Behind */}
                <motion.div
                    className="absolute -inset-4 bg-gradient-to-r from-white/0 via-white/40 to-white/0 blur-3xl opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                />

                {/* Main Glass Pill */}
                <div
                    className="relative flex items-center gap-6 p-1.5 pl-6 pr-1.5 rounded-full overflow-hidden"
                    style={{
                        background: "rgba(255, 255, 255, 0.75)", // Slightly more transparent to show blur
                        backdropFilter: "blur(20px) saturate(200%)", // Increased Blur
                        border: "1px solid rgba(255, 255, 255, 0.9)",
                        boxShadow: "0 25px 50px rgba(0,0,0,0.08), inset 0 0 0 1px rgba(255,255,255,0.5)",
                        minWidth: "580px",
                        justifyContent: "space-between",
                    }}
                >
                    {/* Golden Shine Effect - Clearer/Brighter */}
                    <motion.div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: "linear-gradient(90deg, transparent, rgba(234, 179, 8, 0.4), transparent)", // Increased opacity from 0.15 to 0.4
                        }}
                        initial={{ x: "-100%" }}
                        animate={{ x: "200%" }}
                        transition={{
                            repeat: Infinity,
                            duration: 2.7, // Slightly faster
                            ease: "linear",
                            delay: 0.5,
                            repeatDelay: 0.5
                        }}
                    />

                    {/* Brand Logo */}
                    <div className="cursor-pointer flex items-center gap-3 relative z-10 transition-transform hover:scale-105 duration-300">
                        <span className="font-serif font-black text-xl tracking-wide text-[#0F392B] drop-shadow-sm">
                            visa<span className="text-[#D4AF37]">.ma</span>
                        </span>
                    </div>

                    {/* Navigation Items - CSS Styled */}
                    <div className={styles.navbarLinks}>
                        {navItems.map((item, index) => (
                            <Link
                                key={item.name}
                                href={item.url}
                                className={hoveredIndex === index ? styles.activeLink : ""}
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <Link href="#steps">
                        <button
                            className="relative overflow-hidden text-white px-6 py-3 rounded-full text-base font-bold shadow-[0_10px_30px_rgba(0,0,0,0.25)] hover:shadow-[0_10px_50px_rgba(0,0,0,0.41)] transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center gap-2"
                            style={{
                                background: "linear-gradient(90deg, #245a15, #ffbf00)", width: "140px", height: "56px",
                            }}
                            onMouseMove={(e) => e.currentTarget.style.background = "linear-gradient(90deg, #ffbf00, #245a15)"}
                            onMouseEnter={(e) => e.currentTarget.style.background = "linear-gradient(90deg, #ffbf00, #245a15)"}
                            onMouseLeave={(e) => e.currentTarget.style.background = "linear-gradient(90deg, #245a15, #ffbf00)"}
                        >
                            <span className="relative z-10">Get Started</span>
                        </button>
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}