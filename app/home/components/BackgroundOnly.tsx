import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
// Optional icons - remove/comment if not using lucide-react
import { Plane, Globe, Luggage } from "lucide-react";

export default function BackgroundOnly() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
    const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX - 24);
            mouseY.set(e.clientY - 24);
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            {/* Base darkening */}
            <div className="absolute inset-0 bg-[#051811]/80 z-10" />

            {/* Fluid orbs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                    x: [0, 100, 0],
                    y: [0, -50, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-[-20%] left-[-10%] w-[80vw] h-[80vw] bg-[#0F392B] rounded-full mix-blend-screen filter blur-[100px] opacity-60"
            />
            <motion.div
                animate={{
                    scale: [1, 1.5, 1],
                    rotate: [0, -60, 0],
                    x: [0, -100, 0],
                    y: [0, 100, 0],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] bg-[#1a5c45] rounded-full mix-blend-screen filter blur-[100px] opacity-50"
            />
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    x: [0, 50, 0],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute top-[30%] left-[20%] w-[40vw] h-[40vw] bg-[#D4AF37] rounded-full mix-blend-screen filter blur-[120px] opacity-30"
            />

            {/* Flight path SVG + moving hero plane */}
            <div className="absolute inset-0 z-15">
                <svg className="absolute top-0 left-0 w-full h-full" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id="gradientPathBG" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="transparent" />
                            <stop offset="50%" stopColor="#D4AF37" />
                            <stop offset="100%" stopColor="transparent" />
                        </linearGradient>
                    </defs>
                    <motion.path
                        d="M -100,400 Q 600,0 2000,300"
                        fill="none"
                        stroke="url(#gradientPathBG)"
                        strokeWidth="3"
                        strokeDasharray="10 10"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.6 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
                    />
                </svg>

                <motion.div
                    className="absolute"
                    initial={{ x: "-10vw", y: "45vh", rotate: -15, opacity: 0, scale: 0.8 }}
                    animate={{ x: "110vw", y: "15vh", rotate: 0, opacity: [0, 1, 1, 0], scale: 1.2 }}
                    transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                >
                    {/* If you removed lucide-react, replace with any small SVG or image */}
                    <Plane className="w-40 h-40 text-[#D4AF37] opacity-20 drop-shadow-[0_0_50px_rgba(212,175,55,0.8)]" strokeWidth={1} fill="rgba(212,175,55,0.1)" />
                </motion.div>

                {/* Floating glowing words (purely decorative) */}
                <motion.div
                    className="absolute top-[18%] left-[8%] font-serif text-7xl text-[#D4AF37]/30 font-bold tracking-widest pointer-events-none select-none blur-[1px]"
                    animate={{ y: [0, -30, 0], opacity: [0.1, 0.4, 0.1], textShadow: ["0 0 20px rgba(212,175,55,0.1)", "0 0 50px rgba(212,175,55,0.4)", "0 0 20px rgba(212,175,55,0.1)"] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                >
                    VOYAGE
                </motion.div>

                <motion.div
                    className="absolute top-[45%] right-[2%] font-serif text-9xl text-[#D4AF37]/20 font-bold tracking-tighter pointer-events-none select-none blur-[2px]"
                    animate={{ y: [0, -30, 0], opacity: [0.1, 0.4, 0.1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                    PASSPORT
                </motion.div>

                <motion.div
                    className="absolute bottom-[25%] left-[20%] font-serif text-6xl text-white/20 italic pointer-events-none select-none blur-[1px]"
                    animate={{ y: [0, -30, 0], opacity: [0.05, 0.25, 0.05] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                >
                    Facilité
                </motion.div>

                {/* Floating icons */}
                <motion.div
                    className="absolute top-[25%] right-[20%]"
                    animate={{ rotate: 360, y: [0, -30, 0] }}
                    transition={{ rotate: { duration: 60, ease: "linear", repeat: Infinity }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
                >
                    <Globe className="w-24 h-24 text-[#D4AF37] opacity-20 drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]" />
                </motion.div>

                <motion.div
                    className="absolute bottom-[10%] left-[5%]"
                    animate={{ y: [0, -20, 0], opacity: [0.1, 0.3, 0.1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                    <Luggage className="w-20 h-20 text-white opacity-10 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]" />
                </motion.div>
            </div>

            {/* Gold dust particles */}
            <div className="absolute inset-0 z-15 pointer-events-none">
                {Array.from({ length: 15 }).map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-[#D4AF37] rounded-full"
                        style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}
                        animate={{ opacity: [0, 1, 0], scale: [0, 2, 0] }}
                        transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, delay: Math.random() * 5 }}
                    />
                ))}
            </div>

            {/* Cursor-follow plane (optional) */}
            <motion.div style={{ x: springX, y: springY }} className="fixed top-0 left-0 z-50 pointer-events-none hidden md:block">
                <Plane className="w-12 h-12 text-[#D4AF37] opacity-80 rotate-45 drop-shadow-[0_0_15px_rgba(212,175,55,0.8)]" fill="rgba(212,175,55,0.2)" />
            </motion.div>
        </div>
    );
}
