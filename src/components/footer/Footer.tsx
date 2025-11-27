"use client";

import { motion } from "framer-motion";
import { ArrowUp, Twitter, Instagram, Youtube } from "lucide-react";
import { cn } from "@/lib/utils";

const NAVIGATION = {
    powers: [
        { name: "Drishti", href: "#", color: "bg-cyan-400" },
        { name: "Srijan", href: "#", color: "bg-chitra-gold" },
        { name: "Siddhi", href: "#", color: "bg-purple-400" }
    ],
    order: [
        { name: "Manifesto", href: "#" },
        { name: "Shakti Pricing", href: "#pricing" },
        { name: "Login", href: "#" }
    ],
    signals: [
        { name: "Twitter", icon: Twitter, href: "#", hoverColor: "hover:text-[#1DA1F2]" },
        { name: "Instagram", icon: Instagram, href: "#", hoverColor: "hover:text-[#E1306C]" },
        { name: "Youtube", icon: Youtube, href: "#", hoverColor: "hover:text-[#FF0000]" }
    ]
};

export const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="relative border-t border-white/10 bg-black pt-24 pb-12 overflow-hidden">

            {/* 1. The Giant Watermark (Ancient Carving) */}
            <div className="pointer-events-none absolute -right-32 top-10 opacity-[0.03]">
                <svg width="700" height="700" viewBox="0 0 100 100" fill="none" stroke="white" strokeWidth="0.3">
                    {/* The Third Eye */}
                    <ellipse cx="50" cy="50" rx="40" ry="25" />
                    <path d="M15 50 Q50 30, 85 50 Q50 70, 15 50" strokeWidth="0.4" />
                    <circle cx="50" cy="50" r="12" fill="white" fillOpacity="0.05" />
                    <circle cx="50" cy="50" r="6" fill="white" fillOpacity="0.1" />
                    {/* Rays */}
                    <line x1="50" y1="20" x2="50" y2="10" strokeWidth="0.5" />
                    <line x1="50" y1="80" x2="50" y2="90" strokeWidth="0.5" />
                    <line x1="20" y1="50" x2="10" y2="50" strokeWidth="0.5" />
                    <line x1="80" y1="50" x2="90" y2="50" strokeWidth="0.5" />
                </svg>
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-6">
                <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">

                    {/* 2. The Sangha Magnet (Left) */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="font-clash text-3xl md:text-4xl font-bold text-white">
                                Join the <span className="text-transparent bg-clip-text bg-gradient-to-r from-chitra-gold to-yellow-600">Sangha</span>.
                            </h2>
                            <p className="mt-3 text-slate-400 max-w-md leading-relaxed">
                                Get weekly downloads on creator psychology, AI trends, and algorithm secrets. <span className="text-slate-500">No spam, only wisdom.</span>
                            </p>
                        </div>

                        <div className="flex max-w-md gap-2">
                            <input
                                type="email"
                                placeholder="Enter your frequency..."
                                className="w-full rounded-full border border-white/10 bg-white/5 px-6 py-3 text-white placeholder-slate-600 backdrop-blur-sm focus:border-chitra-gold focus:outline-none focus:ring-1 focus:ring-chitra-gold transition-all"
                            />
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="whitespace-nowrap rounded-full bg-gradient-to-r from-chitra-gold to-yellow-600 px-6 py-3 font-bold text-black shadow-lg shadow-gold/20 transition-shadow hover:shadow-gold/40"
                            >
                                Initiate
                            </motion.button>
                        </div>
                    </div>

                    {/* 3. The Codex (Right) */}
                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">

                        {/* Column 1: Powers */}
                        <div className="space-y-4">
                            <h4 className="font-mono text-xs text-slate-600 uppercase tracking-widest">The Powers</h4>
                            <ul className="space-y-3">
                                {NAVIGATION.powers.map((item) => (
                                    <li key={item.name}>
                                        <a
                                            href={item.href}
                                            className="group flex items-center gap-2 text-sm text-slate-400 transition-all hover:translate-x-1 hover:text-white"
                                        >
                                            <span className={cn("h-1.5 w-1.5 rounded-full opacity-0 transition-opacity group-hover:opacity-100", item.color)} />
                                            {item.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 2: Order */}
                        <div className="space-y-4">
                            <h4 className="font-mono text-xs text-slate-600 uppercase tracking-widest">The Order</h4>
                            <ul className="space-y-3">
                                {NAVIGATION.order.map((item) => (
                                    <li key={item.name}>
                                        <a
                                            href={item.href}
                                            className="group flex items-center gap-2 text-sm text-slate-400 transition-all hover:translate-x-1 hover:text-white"
                                        >
                                            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 opacity-0 transition-opacity group-hover:opacity-100" />
                                            {item.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 3: Signals */}
                        <div className="space-y-4">
                            <h4 className="font-mono text-xs text-slate-600 uppercase tracking-widest">The Signals</h4>
                            <div className="flex gap-4">
                                {NAVIGATION.signals.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <a
                                            key={item.name}
                                            href={item.href}
                                            className={cn("text-slate-400 transition-all hover:scale-110", item.hoverColor)}
                                            aria-label={item.name}
                                        >
                                            <Icon className="h-5 w-5" />
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* 4. The Bottom Bar */}
                <div className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">

                    {/* The Living Signature */}
                    <div className="flex items-center gap-3 text-xs text-slate-600">
                        <span>© 2024 Chitranetra AI.</span>
                        <span className="hidden md:inline">Designed by <span className="text-slate-500">Kapil Chaudhary</span> & <span className="text-chitra-gold/60">The Universe</span>.</span>
                        {/* Tiny Eye Easter Egg */}
                        <motion.div
                            whileHover={{ scale: 1.2, rotate: 5 }}
                            className="h-4 w-4 opacity-30 grayscale hover:grayscale-0 transition-all cursor-pointer"
                            title="👁️"
                        >
                            <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" className="text-chitra-gold">
                                <ellipse cx="50" cy="50" rx="40" ry="25" />
                                <circle cx="50" cy="50" r="12" fill="currentColor" fillOpacity="0.3" />
                                <circle cx="50" cy="50" r="6" fill="currentColor" />
                            </svg>
                        </motion.div>
                    </div>

                    {/* 5. The Ascension Button */}
                    <motion.button
                        onClick={scrollToTop}
                        whileHover={{ y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-medium text-slate-400 backdrop-blur-sm transition-all hover:border-chitra-gold/50 hover:bg-white/10 hover:text-white hover:shadow-lg hover:shadow-gold/10"
                    >
                        <span>Ascend</span>
                        <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-1" />
                    </motion.button>
                </div>

                {/* Legal Links */}
                <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-slate-700">
                    <a href="#" className="hover:text-slate-500 transition-colors">Privacy Policy</a>
                    <span>•</span>
                    <a href="#" className="hover:text-slate-500 transition-colors">Terms of Service</a>
                    <span>•</span>
                    <a href="#" className="hover:text-slate-500 transition-colors">Cookie Settings</a>
                </div>
            </div>
        </footer>
    );
};
