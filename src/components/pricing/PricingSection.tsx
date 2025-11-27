"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Zap, Crown, Sparkles, Box } from "lucide-react";
import { cn } from "@/lib/utils";

const TIERS = [
    {
        id: "ankur",
        name: "Ankur",
        shakti: "The Sprout",
        price: { monthly: 0, yearly: 0 },
        icon: <Box className="h-6 w-6" />,
        orbAnimation: "animate-pulse",
        color: "text-green-400",
        border: "group-hover:border-green-400/50",
        glow: "group-hover:shadow-green-900/20",
        features: ["3 Scripts/mo", "Basic Analysis", "Watermarked Exports"],
        cta: "Start Free"
    },
    {
        id: "vriddhi",
        name: "Vriddhi",
        shakti: "The Growth",
        price: { monthly: 499, yearly: 399 },
        icon: <Zap className="h-6 w-6" />,
        orbAnimation: "animate-spin-slow",
        color: "text-blue-400",
        border: "group-hover:border-blue-400/50",
        glow: "group-hover:shadow-blue-900/20",
        features: ["30 Scripts/mo", "Thumbnail Studio", "Trend Radar (Basic)"],
        cta: "Accelerate"
    },
    {
        id: "siddha",
        name: "Siddha",
        shakti: "The Master",
        popular: true,
        price: { monthly: 999, yearly: 799 },
        icon: <Sparkles className="h-6 w-6" />,
        orbAnimation: "animate-ping",
        color: "text-chitra-gold",
        border: "border-chitra-gold/50",
        glow: "shadow-[0_0_40px_-10px_rgba(212,175,55,0.3)]",
        features: ["Unlimited Scripts", "Style Cloning", "Viral Prediction", "Priority Support"],
        cta: "Achieve Mastery"
    },
    {
        id: "maharathi",
        name: "Maharathi",
        shakti: "The Legend",
        price: { monthly: 2499, yearly: 1999 },
        icon: <Crown className="h-6 w-6" />,
        orbAnimation: "animate-pulse",
        color: "text-purple-400",
        border: "group-hover:border-purple-400/50",
        glow: "group-hover:shadow-purple-900/20",
        features: ["Everything in Siddha", "Team Access", "API Access", "White-label"],
        cta: "Contact Sales"
    }
];

export const PricingSection = () => {
    const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollContainerRef.current && window.innerWidth < 1024) {
            const siddhaIndex = TIERS.findIndex(t => t.id === "siddha");
            const cardWidth = scrollContainerRef.current.scrollWidth / TIERS.length;
            scrollContainerRef.current.scrollTo({
                left: cardWidth * siddhaIndex,
                behavior: "smooth"
            });
        }
    }, []);

    return (
        <section className="relative py-24 bg-midnight-950 overflow-hidden" id="pricing">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)]" />

            <div className="relative z-10 mx-auto max-w-7xl px-4">

                <div className="text-center mb-16 space-y-4">
                    <h2 className="font-clash text-4xl md:text-5xl font-bold text-white">
                        Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-chitra-gold via-yellow-400 to-chitra-gold">Shakti</span>
                    </h2>
                    <p className="text-slate-400">Unlock the power level that matches your ambition.</p>

                    {/* Enhanced Liquid Toggle */}
                    <div className="inline-flex items-center gap-4">
                        <div className="relative inline-flex items-center rounded-full bg-gradient-to-r from-white/5 to-white/10 p-1 backdrop-blur-sm border border-white/10">
                            <motion.div
                                layoutId="billing-indicator"
                                className="absolute h-9 rounded-full bg-gradient-to-r from-chitra-gold via-yellow-500 to-chitra-gold shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                                transition={{ type: "spring", stiffness: 700, damping: 35, mass: 0.8 }}
                            />

                            <button
                                onClick={() => setBilling("monthly")}
                                className={cn(
                                    "relative z-10 px-6 py-2 rounded-full text-sm font-bold transition-all duration-300",
                                    billing === "monthly" ? "text-black" : "text-slate-400 hover:text-white"
                                )}
                            >
                                Monthly
                            </button>

                            <button
                                onClick={() => setBilling("yearly")}
                                className={cn(
                                    "relative z-10 px-6 py-2 rounded-full text-sm font-bold transition-all duration-300",
                                    billing === "yearly" ? "text-black" : "text-slate-400 hover:text-white"
                                )}
                            >
                                Yearly
                            </button>
                        </div>

                        <AnimatePresence>
                            {billing === "yearly" && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8, x: -10 }}
                                    animate={{ opacity: 1, scale: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.8, x: -10 }}
                                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30"
                                >
                                    <span className="text-xs font-bold text-green-400">Save 20%</span>
                                    <motion.span
                                        animate={{ rotate: [0, 10, -10, 0] }}
                                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                                        className="text-green-400"
                                    >
                                        ✨
                                    </motion.span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                <div
                    ref={scrollContainerRef}
                    className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-end lg:grid-flow-col overflow-x-auto snap-x snap-mandatory lg:overflow-visible scrollbar-hide pb-4"
                >
                    {TIERS.map((tier) => (
                        <motion.div
                            key={tier.id}
                            whileHover={{ y: -10 }}
                            className={cn(
                                "group relative flex flex-col rounded-2xl border bg-black/40 backdrop-blur-xl p-6 transition-all duration-300 snap-center min-w-[280px] lg:min-w-0",
                                tier.popular
                                    ? `z-10 lg:-translate-y-4 lg:scale-105 border-chitra-gold/50 bg-black/60 ${tier.glow}`
                                    : `border-white/10 hover:bg-white/5 ${tier.border} ${tier.glow}`
                            )}
                        >
                            {tier.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="relative overflow-hidden rounded-full bg-gradient-to-r from-chitra-gold via-yellow-500 to-chitra-gold px-4 py-1.5 shadow-lg shadow-gold/50"
                                    >
                                        <motion.div
                                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                                            animate={{ x: ["-100%", "200%"] }}
                                            transition={{ duration: 2, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
                                        />
                                        <span className="relative z-10 text-xs font-black text-black tracking-wider">
                                            MOST POPULAR
                                        </span>
                                    </motion.div>
                                </div>
                            )}

                            <div className="mb-6 space-y-2">
                                <div className="relative inline-flex p-3 rounded-lg bg-white/5">
                                    {tier.id === "siddha" && (
                                        <span className={cn("absolute inset-0 rounded-lg", tier.color, tier.orbAnimation)} />
                                    )}
                                    <div className={cn("relative", tier.color, tier.id !== "siddha" && tier.orbAnimation)}>
                                        {tier.icon}
                                    </div>
                                </div>
                                <h3 className="font-clash text-xl font-bold text-white">{tier.name}</h3>
                                <p className="text-xs text-slate-500 font-mono uppercase tracking-widest">{tier.shakti}</p>
                            </div>

                            <div className="mb-6">
                                <div className="flex items-baseline gap-1">
                                    <span className="text-3xl font-bold text-white">₹{tier.price[billing]}</span>
                                    <span className="text-sm text-slate-500">/mo</span>
                                </div>
                                {billing === "yearly" && tier.price.monthly > 0 && (
                                    <div className="text-xs text-green-400 mt-1">
                                        Billed ₹{tier.price.yearly * 12}/yr
                                    </div>
                                )}
                            </div>

                            <ul className="mb-8 space-y-3 flex-1">
                                {tier.features.map((feat, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                                        <Check className={cn("h-4 w-4 shrink-0", tier.color)} />
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className={cn(
                                "w-full rounded-lg py-3 text-sm font-bold transition-all",
                                tier.popular
                                    ? "bg-gradient-to-r from-chitra-gold to-yellow-600 text-black hover:shadow-lg hover:shadow-gold/25"
                                    : "bg-white/10 text-white hover:bg-white/20"
                            )}>
                                {tier.cta}
                            </button>

                        </motion.div>
                    ))}
                </div>
            </div>

            <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
        </section>
    );
};
