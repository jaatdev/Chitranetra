"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Scan, Lock, Cpu, Activity } from "lucide-react";

// 1. The Pre-Calculated Data (The Simulation)
const DEMO_DATA = {
    guruji: {
        name: "Technical Guruji",
        style: "High Energy / Tech",
        hook: "Direct Greeting + Unboxing",
        color: "#D4AF37", // Gold
        gradient: "from-yellow-500 to-amber-700"
    },
    dhruv: {
        name: "Dhruv Rathee",
        style: "Educational / Analytical",
        hook: "Rhetorical Question",
        color: "#38BDF8", // Blue
        gradient: "from-cyan-500 to-blue-700"
    }
};

export const VisionQuestDemo = () => {
    const [status, setStatus] = useState<"IDLE" | "SCANNING" | "RESULTS">("IDLE");
    const [selectedCreator, setSelectedCreator] = useState<"guruji" | "dhruv" | null>(null);

    const startScan = (key: "guruji" | "dhruv") => {
        setSelectedCreator(key);
        setStatus("SCANNING");
        // Simulate the AI "thinking" for 2.5s
        setTimeout(() => setStatus("RESULTS"), 2500);
    };

    const resetScan = () => {
        setStatus("IDLE");
        setSelectedCreator(null);
    };

    return (
        <section className="relative py-24 bg-void-black overflow-hidden">
            {/* 1. The Stage Floor (Grid) */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

            <div className="relative z-10 mx-auto max-w-5xl px-4">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="font-clash text-4xl font-bold text-white mb-4">
                        Test The <span className="text-chitra-gold">Neural Link</span>
                    </h2>
                    <p className="text-slate-400">Initialize a live simulation to see how Chitranetra decodes creator DNA.</p>
                </div>

                {/* 2. The Terminal Container */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-black/80 backdrop-blur-2xl shadow-2xl"
                >
                    {/* 3. The CRT Scanline Texture (Overlay) */}
                    <div className="pointer-events-none absolute inset-0 z-50 bg-[url('/noise.svg')] opacity-10" />
                    <div className="pointer-events-none absolute inset-0 z-50 bg-gradient-to-b from-transparent via-white/5 to-transparent bg-[length:100%_4px]" />

                    {/* Terminal Header */}
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 bg-white/5">
                        <div className="flex gap-2">
                            <div className="h-3 w-3 rounded-full bg-red-500/50" />
                            <div className="h-3 w-3 rounded-full bg-yellow-500/50" />
                            <div className="h-3 w-3 rounded-full bg-green-500/50" />
                        </div>
                        <div className="flex items-center gap-2 font-mono text-xs text-green-500/70">
                            <Activity className="h-3 w-3 animate-pulse" />
                            NEURAL_LINK_V3.0 :: {status}
                        </div>
                    </div>

                    {/* Main Viewport */}
                    <div className="relative min-h-[450px] p-8 md:p-12">

                        {/* STATE: IDLE */}
                        {status === "IDLE" && (
                            <motion.div
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="flex flex-col items-center justify-center space-y-8 py-10"
                            >
                                <div className="relative">
                                    <Cpu className="h-20 w-20 text-slate-700" />
                                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                    </span>
                                </div>

                                <h3 className="font-clash text-2xl text-white">Select Target Frequency</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-lg">
                                    <button
                                        onClick={() => startScan("guruji")}
                                        className="group relative flex items-center gap-4 rounded-lg border border-white/10 bg-white/5 p-4 transition-all hover:bg-white/10 hover:border-chitra-gold/50"
                                    >
                                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-yellow-600 to-yellow-800" />
                                        <div className="text-left">
                                            <div className="font-bold text-white group-hover:text-chitra-gold">Technical Guruji</div>
                                            <div className="text-xs text-slate-500 font-mono">FREQ: 98.2 MHz</div>
                                        </div>
                                    </button>

                                    <button
                                        onClick={() => startScan("dhruv")}
                                        className="group relative flex items-center gap-4 rounded-lg border border-white/10 bg-white/5 p-4 transition-all hover:bg-white/10 hover:border-cyan-500/50"
                                    >
                                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-600 to-blue-800" />
                                        <div className="text-left">
                                            <div className="font-bold text-white group-hover:text-cyan-400">Dhruv Rathee</div>
                                            <div className="text-xs text-slate-500 font-mono">FREQ: 104.5 MHz</div>
                                        </div>
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* STATE: SCANNING */}
                        {status === "SCANNING" && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-20">
                                {/* The Laser Scan */}
                                <motion.div
                                    className="absolute top-0 w-full h-0.5 bg-green-500 shadow-[0_0_20px_rgba(34,197,94,1)] z-30"
                                    animate={{ top: ["0%", "100%", "0%"] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                />

                                {/* The Matrix Rain (Simplified) */}
                                <div className="font-mono text-green-500/50 text-xs absolute top-4 left-4 space-y-1">
                                    <p>{">"} INITIALIZING_HANDSHAKE...</p>
                                    <p>{">"} BYPASSING_FIREWALL...</p>
                                    <p>{">"} EXTRACTING_METADATA...</p>
                                    <p>{">"} DECODING_SYNTAX...</p>
                                </div>

                                <div className="flex flex-col items-center gap-4">
                                    <Scan className="h-16 w-16 text-green-500 animate-pulse" />
                                    <span className="font-mono text-green-400 tracking-widest animate-pulse">DECRYPTING...</span>
                                </div>
                            </div>
                        )}

                        {/* STATE: RESULTS */}
                        {status === "RESULTS" && selectedCreator && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full"
                            >
                                {/* Left: Visible Data */}
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div className="text-xs font-mono text-slate-500">SUBJECT_ID_#{Math.floor(Math.random() * 1000)}</div>
                                        <button onClick={resetScan} className="text-xs text-slate-400 hover:text-white underline">NEW SCAN</button>
                                    </div>

                                    <div>
                                        <h2 className="font-clash text-4xl text-white">{DEMO_DATA[selectedCreator].name}</h2>
                                        <div className={`h-1 w-20 mt-2 rounded bg-gradient-to-r ${DEMO_DATA[selectedCreator].gradient}`} />
                                    </div>

                                    <div className="space-y-3">
                                        <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                                            <span className="text-xs text-slate-400 font-mono block mb-1">SPEAKING_STYLE</span>
                                            <span className="text-white font-medium">{DEMO_DATA[selectedCreator].style}</span>
                                        </div>
                                        <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                                            <span className="text-xs text-slate-400 font-mono block mb-1">HOOK_STRATEGY</span>
                                            <span className="text-white font-medium">{DEMO_DATA[selectedCreator].hook}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Right: Locked Data (The Blur Gate) */}
                                <div className="relative rounded-xl border border-white/5 bg-white/5 p-6 overflow-hidden group">
                                    {/* The Content (Blurred) */}
                                    <div className="filter blur-md opacity-40 space-y-6">
                                        <div className="space-y-2">
                                            <div className="h-4 w-1/3 bg-slate-500 rounded" />
                                            <div className="h-24 w-full bg-slate-600 rounded" />
                                        </div>
                                        <div className="space-y-2">
                                            <div className="h-4 w-1/2 bg-slate-500 rounded" />
                                            <div className="h-8 w-full bg-slate-600 rounded" />
                                        </div>
                                    </div>

                                    {/* The Lock Overlay */}
                                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px] transition-all group-hover:bg-black/60">
                                        <motion.div
                                            whileHover={{ scale: 1.1, rotate: 10 }}
                                            className="rounded-full bg-chitra-gold p-4 shadow-[0_0_30px_rgba(212,175,55,0.4)] cursor-pointer"
                                        >
                                            <Lock className="h-6 w-6 text-black" />
                                        </motion.div>
                                        <span className="mt-4 font-bold text-white uppercase tracking-widest text-sm">Unlock Full DNA</span>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                    </div>
                </motion.div>
            </div>
        </section>
    );
};
