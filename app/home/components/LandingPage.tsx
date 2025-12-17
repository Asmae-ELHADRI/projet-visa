"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2, FileText, Plane, ShieldCheck, Clock, Star, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import styles from "./GetStartedButton.module.css";
import Footer from "./Footer";
import FloatingNavbar from "./FloatingNavbar";
import Carousel3DSteps from "./Carousel3DSteps";


// Component pour animer le texte lettre par lettre
const AnimatedText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
    const letters = text.split("");
    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.05, delayChildren: delay * i },
        }),
    };

    const child = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: "spring" as const, damping: 12, stiffness: 200 },
        },
    };

    return (
        <motion.div
            style={{ display: "inline" }}
            variants={container}
            initial="hidden"
            animate="visible"
        >
            {letters.map((letter, index) => (
                <motion.span key={index} variants={child}>
                    {letter}
                </motion.span>
            ))}
        </motion.div>
    );
};

export default function LandingPage() {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [prefersReduced, setPrefersReduced] = useState(false);
    const getStartedRef = useRef<HTMLButtonElement>(null);
    const stepsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Check for reduced motion preference
        const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        setPrefersReduced(mediaQuery.matches);

        const handleMediaChange = (e: MediaQueryListEvent) => {
            setPrefersReduced(e.matches);
        };
        mediaQuery.addEventListener("change", handleMediaChange);

        return () => mediaQuery.removeEventListener("change", handleMediaChange);
    }, []);

    useEffect(() => {
        let ticking = false;
        let latestScroll = 0;

        const handleScroll = () => {
            latestScroll = window.scrollY || window.pageYOffset;
            if (!ticking) {
                requestAnimationFrame(updateProgress);
                ticking = true;
            }
        };

        const updateProgress = () => {
            ticking = false;
            const scrollTop = latestScroll;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
            setScrollProgress(pct);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", updateProgress);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", updateProgress);
        };
    }, []);

    const handleGetStarted = () => {
        if (stepsRef.current) {
            try {
                stepsRef.current.scrollIntoView({
                    behavior: prefersReduced ? "auto" : "smooth",
                    block: "start"
                });
            } catch (e) {
                window.scrollTo(0, stepsRef.current.offsetTop);
            }
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleGetStarted();
        }
    };

    return (
        <div className="min-h-screen bg-white text-[#0F392B] font-sans relative">
            {/* Scroll Progress Bar */}
            <div
                className={styles.scrollProgress}
                style={{ width: `${scrollProgress}%` }}
                aria-hidden="true"
            />

            {/* Floating Get Started Button */}


            {/* Navigation */}
            <FloatingNavbar />


            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">

                    {/* H1 avec animations avancées */}
                    <motion.h1
                        className="text-5xl md:text-8xl font-serif font-medium leading-tight mb-8 relative"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.2 }}
                    >
                        {/* Ligne 1: "Seamless Entry to" */}
                        <motion.div
                            className="mb-4 block"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                        >
                            <AnimatedText text="Seamless Entry to" delay={0.3} />
                        </motion.div>

                        {/* Ligne 2: "Morocco" avec effets spéciaux */}
                        <motion.div
                            className="relative inline-block"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
                        >
                            {/* Fond dégradé animé derrière "Morocco" */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/30 via-[#D4AF37]/50 to-[#D4AF37]/30 rounded-lg blur-xl"
                                animate={{
                                    scale: [1, 1.1, 1],
                                    opacity: [0.3, 0.6, 0.3],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                style={{ zIndex: -1, padding: "20px 40px" }}
                            />

                            {/* Texte "Morocco" animé */}
                            <motion.span
                                className="text-[#D4AF37] italic relative inline-block px-6 py-2"
                                whileHover={{
                                    scale: 1.08,
                                    textShadow: "0 0 20px rgba(212, 175, 55, 0.6)",
                                }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <AnimatedText text="Morocco" delay={0.6} />

                                {/* Underline animée */}
                                <motion.div
                                    className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#D4AF37]/0 via-[#D4AF37] to-[#D4AF37]/0 rounded-full"
                                    initial={{ width: "0%" }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 1, delay: 1.2 }}
                                    style={{ width: "100%" }}
                                />
                            </motion.span>
                        </motion.div>
                    </motion.h1>

                    {/* Paragraphe */}
                    <motion.p
                        className="mt-8 max-w-2xl mx-auto text-lg md:text-xl text-gray-600 font-light leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.0 }}
                    >
                        Experience the elegance of simplified travel. <motion.span
                            className="font-semibold text-[#0F392B] relative"
                            whileHover={{ scale: 1.05 }}
                        >
                            Fast, Secure
                        </motion.span>,
                        and <motion.span
                            className="font-semibold text-[#0F392B] relative"
                            whileHover={{ scale: 1.05 }}
                        >
                            Exclusive
                        </motion.span> visa processing.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.2 }}
                    >
                        <button
                            ref={getStartedRef}
                            onClick={handleGetStarted}
                            onKeyDown={handleKeyDown}
                            aria-label="Get started"
                            title="Get started"
                            className={`${styles.getStarted} ${styles.float}`}
                        >
                            Get Started
                        </button>
                    </motion.div>
                </div>

                {/* Abstract Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-30 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-br from-[#D4AF37]/20 to-transparent rounded-full blur-3xl" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-gradient-to-tl from-[#0F392B]/10 to-transparent rounded-full blur-3xl" />
                </div>
            </section>

            {/* Steps Section */}
            <section ref={stepsRef} id="steps" className="py-24 bg-[#FAFAFA]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-serif text-[#0F392B] mb-4">The <span className="italic text-[#D4AF37]">Process</span></h2>
                        <p className="text-gray-500">Three steps to your destination. Simplified, refined, and efficient.</p>
                    </div>
                    <Carousel3DSteps />
                </div>
            </section>

            {/* Excellence Section */}
            <section id="impact" className="py-24 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left Column - Content */}
                        <div className="relative flex flex-col justify-center">

                            <div className="relative z-10 max-w-xl">
                                <motion.h2
                                    className="text-5xl lg:text-7xl font-serif text-[#0F392B] mb-8 leading-[1.1]"
                                    initial={{ opacity: 0, x: -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8 }}
                                >
                                    Leave the <span className="relative inline-block mx-2 text-gray-400 decoration-[3px] decoration-[#f5c73d] line-through decoration-wavy">chaos</span> behind.
                                    <br />
                                    Embrace <span className="text-[#f5c73d] font-medium relative">
                                        Excellence
                                        <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#f5c73d]" viewBox="0 0 100 10" preserveAspectRatio="none">
                                            <path d="M0 5 Q 50 10 100 5" fill="transparent" stroke="currentColor" strokeWidth="2" />
                                        </svg>
                                    </span>.
                                </motion.h2>

                                <motion.p
                                    className="text-lg text-gray-600 leading-relaxed mb-12 font-light"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                >
                                    Traditional visa processes are outdated. We have reimagined the entry experience to be as seamless as your flight.
                                </motion.p>

                                <ul className="space-y-6">
                                    {[
                                        { text: "Accelerated Processing (<24h)", delay: 0.3 },
                                        { text: "24/7 VIP Support", delay: 0.4 },
                                        { text: "Secure & Encrypted Handling", delay: 0.5 }
                                    ].map((item, i) => (
                                        <motion.li
                                            key={i}
                                            className="flex items-center gap-4 text-[#0F392B] text-lg font-medium"
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: item.delay }}
                                        >
                                            <div className="w-7 h-7 rounded-full border-2 border-[#D4AF37] flex items-center justify-center flex-shrink-0">
                                                <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                                            </div>
                                            {item.text}
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Right Column - Visual Card (Deep 3D Professional) */}
                        <div className="relative h-[600px] w-full perspective-[1200px] group">
                            <motion.div
                                className="relative w-full h-full preserve-3d transition-transform duration-700 ease-out group-hover:rotate-x-2 group-hover:rotate-y-2"
                                initial={{ opacity: 0, rotateY: 10, rotateX: 5 }}
                                whileInView={{ opacity: 1, rotateY: -6, rotateX: 3 }}
                                transition={{ duration: 1.2, ease: "easeOut" }}
                                viewport={{ once: true }}
                                style={{ transformStyle: "preserve-3d" }}
                            >
                                {/* Main Image Card */}
                                <div
                                    className="absolute inset-0 rounded-[2.5rem] overflow-hidden shadow-[0_50px_90px_-20px_rgba(0,0,0,0.35)] border-[8px] border-white bg-white"
                                    style={{ transform: "translateZ(0px)" }}
                                >
                                    <img
                                        src="/man-airport.png"
                                        alt="Traveler relaxing in airport"
                                        className="w-full h-full object-cover scale-110 group-hover:scale-105 transition-transform duration-1000"
                                    />
                                    {/* Premium Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F392B]/60 via-[#0F392B]/10 to-transparent mix-blend-multiply" />

                                    {/* Gloss Reflection */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-white/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                </div>

                                {/* Floating "Status" Card - EXTREME 3D POP */}
                                <motion.div
                                    className="absolute bottom-24 -left-16 z-30"
                                    style={{ transform: "translateZ(100px)" }}
                                    initial={{ y: 30, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.5, duration: 0.8 }}
                                >
                                    <div className="bg-white/85 p-6 pr-10 rounded-3xl shadow-[0_30px_60px_rgba(0,0,0,0.25)] border border-white/70 flex items-center gap-5 relative overflow-hidden">
                                        {/* Shimmer Effect */}
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full animate-[shimmer_3s_infinite]" />

                                        <div className="w-16 h-16 bg-gradient-to-br from-[#33cc6b] to-[#24964d] rounded-full flex items-center justify-center shadow-lg shadow-[#33cc6b]/30 relative z-10">
                                            <CheckCircle2 className="w-8 h-8 text-white" />
                                        </div>
                                        <div className="relative z-10">
                                            <p className="text-xs text-[#0F392B]/60 font-bold uppercase tracking-widest mb-1">Visa Status</p>
                                            <p className="text-[#0F392B] text-3xl font-serif font-bold tracking-tight">Approved</p>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Decorative Background Blobs (Deep Depth) */}
                                <div
                                    className="absolute -top-20 -right-20 w-80 h-80 bg-[#f5c73d]/20 rounded-full blur-[90px]"
                                    style={{ transform: "translateZ(-100px)" }}
                                />
                                <div
                                    className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#33cc6b]/15 rounded-full blur-[90px]"
                                    style={{ transform: "translateZ(-100px)" }}
                                />
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <Footer />
        </div>
    );
}