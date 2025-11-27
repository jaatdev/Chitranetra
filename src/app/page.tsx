import { NoiseOverlay, ConstellationCanvas, VignetteOverlay } from '@/components/background';
import { VisionInput } from '@/components/VisionInput';
import { LiquidCTA } from '@/components/LiquidCTA';
import { SanghaBar } from '@/components/SanghaBar';
import { HeroInteractionLayer } from '@/components/HeroInteractionLayer';
import { FeaturesSection } from '@/components/features/FeaturesSection';
import { VisionQuestDemo } from '@/components/demo/VisionQuestDemo';
import { PricingSection } from '@/components/pricing/PricingSection';
import { Footer } from '@/components/footer/Footer';
import { ScrollProvider } from '@/context/ScrollContext';
import { SushumnaSpine } from '@/components/layout/SushumnaSpine';
import { MayaSection } from '@/components/maya/MayaSection';
import { Navbar } from '@/components/navigation/Navbar';
import { ImmersionController } from '@/components/navigation/ImmersionController';

export default function Home() {
  return (
    <ScrollProvider>
      <div className="relative min-h-screen w-full overflow-hidden bg-slate-950">
        {/* The Adaptive Chameleon Navbar */}
        <Navbar />

        {/* The Reality Switch (Immersion Controller) */}
        <ImmersionController />

        {/* The Sushumna Spine (z-0, behind everything) */}
        <SushumnaSpine />

        {/* Layer 1: The Deepest Dark (Substrate) */}
        <NoiseOverlay />

        {/* Layers 2 & 3: Constellation Engine + Interactive Force Field */}
        <ConstellationCanvas />

        {/* Layer 4: The Vignette (Focus Lens) */}
        <VignetteOverlay />

        {/* Hero Section Container - Managed by Interaction Layer */}
        <HeroInteractionLayer>
          <div className="relative z-20 min-h-screen flex items-center justify-center pb-48">
            <div className="relative z-10 text-center space-y-8 w-full">
              <h1 className="text-6xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                🧿 Chitranetra
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto px-6">
                The Third Eye of YouTube Analytics - AI-powered content analysis and script generation platform
              </p>

              {/* Step 4: The Prism Input (The Immediate Hook) */}
              <VisionInput />

              {/* Alternative Path Divider */}
              <div className="flex items-center gap-4 max-w-md mx-auto px-6">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <span className="text-sm text-slate-400 uppercase tracking-wider">or</span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </div>

              {/* Step 5: The Liquid Metal CTA (The Gateway) */}
              <LiquidCTA>
                ✨ Explore Platform
              </LiquidCTA>
            </div>
          </div>

          {/* Step 6: The Sangha (The Trust Stack) */}
          <SanghaBar />
        </HeroInteractionLayer>

        {/* NEW: The Maya (The Glitch Field) */}
        <MayaSection />

        {/* Step 8: The Three Powers (Features Section) */}
        <FeaturesSection />

        {/* Step 9: The Vision Quest (Interactive Demo) */}
        <VisionQuestDemo />

        {/* Step 10: The Shakti Cores (Pricing) */}
        <PricingSection />

        {/* Step 11: The Legacy (Footer) */}
        <Footer />
      </div>
    </ScrollProvider>
  );
}