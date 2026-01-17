"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import HeadphoneScroll from "@/components/HeadphoneScroll";

// Animated section with cleaner animation
function AnimatedSection({
  children,
  className = "",
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Feature card - cleaner design
function FeatureCard({
  icon,
  title,
  description,
  stat,
  statLabel,
  delay = 0,
  isAI = false
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
  delay?: number;
  isAI?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className={`group relative p-8 lg:p-10 rounded-3xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/[0.06] hover:border-white/[0.12] transition-colors duration-500`}
    >
      <div className="flex flex-col h-full">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6
                      ${isAI ? 'bg-gradient-to-br from-violet-500/20 to-purple-600/20 border border-violet-500/20' : 'bg-white/[0.04] border border-white/[0.06]'} 
                      group-hover:scale-110 transition-transform duration-500`}>
          {icon}
        </div>
        
        <div className="mb-auto">
          <h3 className={`text-lg lg:text-xl font-semibold mb-3 tracking-tight ${isAI ? 'bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent' : 'text-white'}`}>
            {title}
          </h3>
          <p className="text-sm text-white/40 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.06]">
          <span className="text-4xl lg:text-5xl font-light text-white/90 tracking-tight">{stat}</span>
          <span className="text-xs text-white/30 ml-2 uppercase tracking-wider">{statLabel}</span>
        </div>
      </div>
    </motion.div>
  );
}

// AI Feature card - cleaner design
function AIFeatureCard({
  icon,
  title,
  description,
  delay = 0
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group relative p-8 rounded-3xl bg-gradient-to-br from-violet-500/[0.08] to-purple-600/[0.04] border border-violet-500/10 hover:border-violet-500/20 transition-all duration-500"
    >
      <div className="flex items-start gap-5">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-xl text-white shrink-0 group-hover:scale-110 transition-transform duration-500">
          {icon}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
          <p className="text-sm text-white/40 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// Testimonial - cleaner design
function TestimonialCard({
  quote,
  author,
  role,
  avatar,
  delay = 0
}: {
  quote: string;
  author: string;
  role: string;
  avatar: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group p-8 lg:p-10 rounded-3xl bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.06] hover:border-white/[0.12] transition-all duration-500"
    >
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      
      <p className="text-lg lg:text-xl text-white/80 leading-relaxed mb-8 font-light">
        &ldquo;{quote}&rdquo;
      </p>
      
      <div className="flex items-center gap-4 pt-6 border-t border-white/[0.06]">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-sm font-semibold text-black">
          {avatar}
        </div>
        <div>
          <p className="text-sm font-medium text-white">{author}</p>
          <p className="text-xs text-white/40 mt-0.5">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const marqueeX = useTransform(scrollYProgress, [0, 1], [0, -300]);

  const features = [
    { icon: "🎧", title: "50mm Titanium Drivers", description: "Custom titanium-coated diaphragms deliver pristine highs and thunderous bass with zero distortion.", stat: "50", statLabel: "mm" },
    { icon: "⚡", title: "40hr Battery Life", description: "All-day power with quick charge technology. Just 10 minutes gives you 3 hours of playback.", stat: "40", statLabel: "hours" },
    { icon: "🔇", title: "Adaptive ANC", description: "AI-powered noise cancellation that learns and adapts to your environment in real-time.", stat: "-45", statLabel: "dB", isAI: true },
    { icon: "🌐", title: "Spatial Audio", description: "Immersive 3D soundscapes with dynamic head tracking for cinema-quality audio anywhere.", stat: "360", statLabel: "°" },
  ];

  const aiFeatures = [
    { icon: "🧠", title: "AI Sound Personalization", description: "Machine learning analyzes your hearing profile to create a unique sound signature tailored just for you." },
    { icon: "🎤", title: "Voice Assistant Pro", description: "Advanced natural language processing for seamless voice control. Works offline with on-device AI." },
    { icon: "🎵", title: "Smart Audio Enhancement", description: "Real-time AI upscaling transforms compressed audio to studio quality. Hear what you've been missing." },
    { icon: "🌍", title: "Adaptive Environment AI", description: "Intelligent scene detection automatically adjusts ANC and EQ based on your surroundings." },
  ];

  const testimonials = [
    { quote: "The AI sound personalization is a game-changer. Like having a sound engineer in my ears.", author: "Sarah Chen", role: "Grammy-winning Producer", avatar: "SC" },
    { quote: "I've tested hundreds of headphones. Zenith X sets a new standard for premium audio.", author: "Marcus Reid", role: "Audio Engineer, Spotify", avatar: "MR" },
    { quote: "The attention to detail is phenomenal. Worth every penny.", author: "Alex Nomura", role: "Tech Reviewer", avatar: "AN" },
  ];

  const specs = [
    { label: "Driver Size", value: "50mm" },
    { label: "Frequency", value: "5Hz-40kHz" },
    { label: "Impedance", value: "32Ω" },
    { label: "ANC", value: "-45dB" },
    { label: "Battery", value: "40 hours" },
    { label: "Bluetooth", value: "5.3 aptX" },
  ];

  return (
    <main className="min-h-screen bg-[#050505]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 lg:px-12 py-4 lg:py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
              <span className="text-black text-sm font-bold">Z</span>
            </div>
            <span className="text-white text-lg font-semibold tracking-tight hidden sm:block">
              Zenith
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hidden md:flex items-center gap-1 bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-full px-2 py-2"
          >
            {[
              { label: "Features", href: "#specs" },
              { label: "AI", href: "#ai-features" },
              { label: "Reviews", href: "#reviews" },
              { label: "About", href: "#about" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-5 py-2.5 text-white/50 text-sm hover:text-white hover:bg-white/[0.06] rounded-full transition-all duration-300"
              >
                {item.label}
              </a>
            ))}
          </motion.div>

          <div className="flex items-center gap-4">
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="hidden sm:block px-6 py-2.5 bg-white text-black font-medium text-sm rounded-full hover:bg-white/90 transition-colors duration-300"
            >
              Pre-Order
            </motion.button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2 bg-[#0a0a0a] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6"
          >
            {[
              { label: "Features", href: "#specs" },
              { label: "AI", href: "#ai-features" },
              { label: "Reviews", href: "#reviews" },
              { label: "About", href: "#about" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-white/60 text-base hover:text-white transition-colors border-b border-white/[0.06] last:border-0"
              >
                {item.label}
              </a>
            ))}
            <button className="w-full mt-6 py-3.5 bg-white text-black text-sm font-semibold rounded-xl">
              Pre-Order Now
            </button>
          </motion.div>
        )}
      </nav>

      {/* Hero */}
      <section id="hero">
        <HeadphoneScroll />
      </section>

      {/* Marquee - cleaner */}
      <section className="relative z-10 py-8 overflow-hidden border-y border-white/[0.04]">
        <motion.div style={{ x: marqueeX }} className="flex gap-16 whitespace-nowrap">
          {[...Array(3)].map((_, setIndex) => (
            <div key={setIndex} className="flex gap-16 items-center">
              {["AI POWERED", "TITANIUM DRIVERS", "40HR BATTERY", "STUDIO QUALITY", "ADAPTIVE ANC"].map((text, i) => (
                <span key={i} className="text-3xl lg:text-4xl font-semibold text-white/[0.04] tracking-tight flex items-center gap-6">
                  {text}
                  <span className="text-amber-500/20">✦</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features - cleaner layout */}
      <section id="specs" className="relative z-10 py-32 lg:py-40 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-20">
            <span className="inline-block text-xs text-amber-400/80 uppercase tracking-[0.3em] font-medium mb-6">
              Specifications
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Built for{" "}
              <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
                Perfection
              </span>
            </h2>
            <p className="mt-6 text-lg text-white/40 max-w-2xl mx-auto">
              Every component engineered for uncompromising audio quality
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* AI Features Section - cleaner */}
      <section id="ai-features" className="relative z-10 py-32 lg:py-40 px-6 lg:px-12 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-20">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-violet-500/10 border border-violet-500/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
              <span className="text-xs text-violet-300/80 uppercase tracking-wider font-medium">Powered by AI</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Intelligence{" "}
              <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                Built In
              </span>
            </h2>
            <p className="mt-6 text-lg text-white/40 max-w-2xl mx-auto">
              Advanced machine learning algorithms that adapt to you
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {aiFeatures.map((feature, index) => (
              <AIFeatureCard key={index} {...feature} delay={index * 0.1} />
            ))}
          </div>

          {/* AI Demo - cleaner */}
          <AnimatedSection delay={0.2}>
            <div className="rounded-3xl bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.06] p-10 lg:p-16">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <span className="text-xs text-violet-400 uppercase tracking-[0.3em] font-medium">Live Demo</span>
                  <h3 className="text-3xl lg:text-4xl font-bold text-white mt-4 mb-6">
                    AI Sound Calibration
                  </h3>
                  <p className="text-white/40 text-base leading-relaxed mb-8">
                    Our AI analyzes your unique hearing profile in under 60 seconds,
                    creating a personalized sound signature that evolves with you.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {["Hearing Analysis", "Preference Learning", "Auto-EQ"].map((tag) => (
                      <span key={tag} className="px-4 py-2 rounded-full text-sm text-white/50 bg-white/[0.04] border border-white/[0.06]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Visualization - cleaner */}
                <div className="relative h-64 rounded-2xl bg-gradient-to-b from-violet-500/[0.08] to-purple-600/[0.04] border border-violet-500/10 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center gap-1.5">
                    {[...Array(24)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 rounded-full bg-gradient-to-t from-violet-500 to-purple-400"
                        animate={{
                          height: [16, 40 + Math.random() * 80, 16],
                        }}
                        transition={{
                          duration: 1 + Math.random() * 0.5,
                          repeat: Infinity,
                          delay: i * 0.05,
                          ease: "easeInOut"
                        }}
                      />
                    ))}
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between text-xs text-white/30 font-mono">
                    <span>20Hz</span>
                    <span>1kHz</span>
                    <span>20kHz</span>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Quick Specs - cleaner */}
      <section id="tech-specs" className="relative z-10 py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {specs.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                className="text-center py-8 px-4 rounded-2xl bg-white/[0.02] border border-white/[0.04]"
              >
                <span className="text-2xl lg:text-3xl font-light text-white tracking-tight">{spec.value}</span>
                <span className="text-[10px] text-white/30 block mt-2 uppercase tracking-wider">{spec.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - cleaner */}
      <section id="reviews" className="relative z-10 py-32 lg:py-40 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-20">
            <span className="inline-block text-xs text-amber-400/80 uppercase tracking-[0.3em] font-medium mb-6">
              Reviews
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Loved by{" "}
              <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
                Professionals
              </span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA - cleaner */}
      <section id="preorder" className="relative z-10 py-32 lg:py-40 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="relative rounded-[32px] bg-gradient-to-b from-white/[0.04] to-transparent border border-white/[0.08] p-12 lg:p-20 text-center overflow-hidden">
              {/* Ambient glow */}
              <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px]" />
              
              <div className="relative">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
                  Ready for
                  <br />
                  <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
                    Perfect Sound?
                  </span>
                </h2>
                <p className="text-white/40 text-lg mb-10 max-w-lg mx-auto">
                  Join thousands who elevated their listening experience.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto px-10 py-4 bg-white text-black font-semibold text-base rounded-full relative overflow-hidden group"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      Pre-Order $549
                      <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.button>

                  <button className="px-8 py-4 text-white/50 hover:text-white transition-colors text-base flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/40 transition-colors">
                      <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    Watch Video
                  </button>
                </div>

                <p className="text-white/20 text-sm mt-10 tracking-wide">
                  Free shipping · 30-day returns · 2-year warranty
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer - cleaner */}
      <footer id="about" className="relative z-10 py-16 lg:py-20 px-6 lg:px-12 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                  <span className="text-black text-sm font-bold">Z</span>
                </div>
                <span className="text-white text-base font-semibold tracking-tight">
                  Zenith Audio
                </span>
              </div>
              <p className="text-white/30 text-sm leading-relaxed">
                Premium audio experiences since 2020.
              </p>
            </div>

            {[
              { title: "Products", links: ["Zenith X", "Zenith Pro", "Accessories"] },
              { title: "Company", links: ["About", "Careers", "Press"] },
              { title: "Support", links: ["Help", "Warranty", "Contact"] },
            ].map((section, index) => (
              <div key={index}>
                <h4 className="text-sm font-medium text-white mb-5">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-white/30 hover:text-white transition-colors duration-300">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/[0.06]">
            <p className="text-white/20 text-sm order-2 sm:order-1">
              © 2026 Zenith Audio. California.
            </p>

            <div className="flex items-center gap-8 order-1 sm:order-2">
              {["Twitter", "Instagram", "YouTube"].map((social) => (
                <a key={social} href="#" className="text-white/20 hover:text-white text-sm transition-colors duration-300">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
