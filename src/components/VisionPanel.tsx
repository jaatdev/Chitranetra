'use client';

import { motion } from 'framer-motion';
import { LucideIcon, Eye, Sparkles, TrendingUp, FileText, BarChart3, Lightbulb, Zap, Target, Rocket } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  gradient: string;
}

interface FeatureColumn {
  title: string;
  items: FeatureItem[];
}

const FEATURES: FeatureColumn[] = [
  {
    title: 'Drishti (Vision)',
    items: [
      {
        icon: Eye,
        title: 'Channel Analysis',
        description: 'Deep dive into any YouTube channel',
        href: '/features/analysis',
        gradient: 'from-blue-500 to-cyan-500',
      },
      {
        icon: BarChart3,
        title: 'Content Insights',
        description: 'Understand what works and why',
        href: '/features/insights',
        gradient: 'from-purple-500 to-blue-500',
      },
      {
        icon: TrendingUp,
        title: 'Trend Radar',
        description: 'Spot viral patterns before they peak',
        href: '/features/trends',
        gradient: 'from-cyan-500 to-teal-500',
      },
    ],
  },
  {
    title: 'Srijan (Creation)',
    items: [
      {
        icon: FileText,
        title: 'Script Generator',
        description: 'Create viral scripts in seconds',
        href: '/features/script-generator',
        gradient: 'from-amber-500 to-orange-500',
      },
      {
        icon: Lightbulb,
        title: 'Idea Engine',
        description: 'Never run out of content ideas',
        href: '/features/ideas',
        gradient: 'from-yellow-500 to-amber-500',
      },
      {
        icon: Sparkles,
        title: 'Style Cloner',
        description: 'Adapt successful content styles',
        href: '/features/style-clone',
        gradient: 'from-pink-500 to-rose-500',
      },
    ],
  },
  {
    title: 'Siddhi (Mastery)',
    items: [
      {
        icon: Target,
        title: 'SEO Optimizer',
        description: 'Rank higher in search results',
        href: '/features/seo',
        gradient: 'from-green-500 to-emerald-500',
      },
      {
        icon: Zap,
        title: 'Hook Crafter',
        description: 'Write irresistible titles & thumbnails',
        href: '/features/hooks',
        gradient: 'from-violet-500 to-purple-500',
      },
      {
        icon: Rocket,
        title: 'Growth Accelerator',
        description: 'Strategic roadmap to 100K subs',
        href: '/features/growth',
        gradient: 'from-red-500 to-pink-500',
      },
    ],
  },
];

interface VisionPanelProps {
  isMobile?: boolean;
}

export default function VisionPanel({ isMobile = false }: VisionPanelProps) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  if (isMobile) {
    return (
      <div className="space-y-1 py-2">
        {FEATURES.flatMap((column) =>
          column.items.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 transition-colors"
            >
              {item.title}
            </Link>
          ))
        )}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[800px] bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
    >
      {/* Grid of Power */}
      <div className="grid grid-cols-3 gap-6 p-8">
        {FEATURES.map((column) => (
          <div key={column.title} className="space-y-4">
            {/* Column Header */}
            <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider">
              {column.title}
            </h3>

            {/* Micro-Cards */}
            <div className="space-y-2">
              {column.items.map((item) => {
                const Icon = item.icon;
                const isHovered = hoveredItem === item.title;

                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    onMouseEnter={() => setHoveredItem(item.title)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className="block group"
                  >
                    <motion.div
                      className="relative p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all duration-200"
                      whileHover={{ scale: 1.02 }}
                    >
                      {/* Icon Container */}
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-3`}>
                        <motion.div
                          animate={isHovered ? { scale: [1, 1.1, 1] } : {}}
                          transition={{ duration: 0.3 }}
                        >
                          <Icon className="w-5 h-5 text-white" />
                        </motion.div>
                      </div>

                      {/* Content */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-white text-sm">
                            {item.title}
                          </h4>
                          <motion.span
                            initial={{ opacity: 0, x: -5 }}
                            animate={isHovered ? { opacity: 1, x: 0 } : { opacity: 0, x: -5 }}
                            transition={{ duration: 0.2 }}
                            className="text-white/60"
                          >
                            →
                          </motion.span>
                        </div>
                        <p className="text-xs text-white/50 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Featured Insight Footer */}
      <div className="border-t border-white/10 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-orange-500/10 px-8 py-4">
        <Link href="/features/trends" className="flex items-center justify-between group">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 text-[10px] font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full uppercase tracking-wider">
              New
            </span>
            <span className="text-sm text-white/90 font-medium">
              Trend Radar 2.0 is live
            </span>
            <span className="text-xs text-white/50">
              Predict viral content 7 days ahead
            </span>
          </div>
          <motion.span
            className="text-white/60 group-hover:text-white transition-colors"
            whileHover={{ x: 3 }}
          >
            →
          </motion.span>
        </Link>
      </div>
    </motion.div>
  );
}
