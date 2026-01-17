"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import {
    useScroll,
    useTransform,
    motion,
    useMotionValueEvent,
    AnimatePresence,
} from "framer-motion";

const TOTAL_FRAMES = 240;

const getFramePath = (index: number): string => {
    const frameNumber = String(index + 1).padStart(3, "0");
    return `/frames/ezgif-frame-${frameNumber}.png`;
};

export default function HeadphoneScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadProgress, setLoadProgress] = useState(0);
    const currentFrameRef = useRef(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

    // Responsive text positioning
    const titleOpacity = useTransform(scrollYProgress, [0, 0.05, 0.1], [1, 1, 0]);
    const titleY = useTransform(scrollYProgress, [0, 0.1], [0, -30]);

    const section1Opacity = useTransform(scrollYProgress, [0.12, 0.18, 0.32, 0.38], [0, 1, 1, 0]);
    const section1X = useTransform(scrollYProgress, [0.12, 0.18], [-40, 0]);

    const section2Opacity = useTransform(scrollYProgress, [0.42, 0.48, 0.62, 0.68], [0, 1, 1, 0]);
    const section2X = useTransform(scrollYProgress, [0.42, 0.48], [40, 0]);

    const ctaOpacity = useTransform(scrollYProgress, [0.75, 0.82, 1], [0, 1, 1]);
    const ctaY = useTransform(scrollYProgress, [0.75, 0.82], [40, 0]);

    // Optimized parallel image loading
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = new Array(TOTAL_FRAMES);
            let loaded = 0;

            const loadImage = (src: string, index: number): Promise<void> => {
                return new Promise((resolve) => {
                    const img = new Image();
                    img.onload = () => {
                        loadedImages[index] = img;
                        loaded++;
                        setLoadProgress(Math.round((loaded / TOTAL_FRAMES) * 100));
                        resolve();
                    };
                    img.onerror = () => resolve();
                    img.src = src;
                });
            };

            // Load in larger batches for speed
            const batchSize = 40;
            for (let i = 0; i < TOTAL_FRAMES; i += batchSize) {
                const batch = [];
                for (let j = i; j < Math.min(i + batchSize, TOTAL_FRAMES); j++) {
                    batch.push(loadImage(getFramePath(j), j));
                }
                await Promise.all(batch);
            }

            setImages(loadedImages);
            setIsLoading(false);

            const canvas = canvasRef.current;
            const ctx = canvas?.getContext("2d", { alpha: false });
            if (canvas && ctx && loadedImages[0]) {
                canvas.width = loadedImages[0].naturalWidth;
                canvas.height = loadedImages[0].naturalHeight;
                ctx.drawImage(loadedImages[0], 0, 0);
            }
        };

        loadImages();
    }, []);

    const drawFrame = useCallback(
        (index: number) => {
            const canvas = canvasRef.current;
            const ctx = canvas?.getContext("2d", { alpha: false });
            const img = images[index];

            if (canvas && ctx && img && currentFrameRef.current !== index) {
                currentFrameRef.current = index;
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            }
        },
        [images]
    );

    useMotionValueEvent(frameIndex, "change", (latest) => {
        const index = Math.round(latest);
        if (index >= 0 && index < images.length) {
            requestAnimationFrame(() => drawFrame(index));
        }
    });

    return (
        <div ref={containerRef} className="relative" style={{ height: "450vh" }}>
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
                {/* Ambient glow */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/3 left-1/4 w-80 lg:w-[500px] h-80 lg:h-[500px] bg-amber-500/[0.03] rounded-full blur-[120px]" />
                    <div className="absolute bottom-1/4 right-1/4 w-64 lg:w-96 h-64 lg:h-96 bg-violet-500/[0.03] rounded-full blur-[100px]" />
                </div>

                {/* Loading */}
                <AnimatePresence>
                    {isLoading && (
                        <motion.div
                            initial={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]"
                        >
                            {/* Clean circular progress */}
                            <div className="relative mb-8">
                                <svg className="w-20 h-20 -rotate-90" viewBox="0 0 100 100">
                                    <circle
                                        cx="50"
                                        cy="50"
                                        r="44"
                                        fill="none"
                                        stroke="rgba(255,255,255,0.04)"
                                        strokeWidth="2"
                                    />
                                    <circle
                                        cx="50"
                                        cy="50"
                                        r="44"
                                        fill="none"
                                        stroke="url(#loadGradient)"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeDasharray={`${loadProgress * 2.76} 276`}
                                        className="transition-all duration-200"
                                    />
                                    <defs>
                                        <linearGradient id="loadGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#fbbf24" />
                                            <stop offset="100%" stopColor="#f59e0b" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-2xl font-light text-white/80 tabular-nums">
                                        {loadProgress}
                                    </span>
                                </div>
                            </div>
                            <p className="text-white/30 text-xs tracking-[0.3em] uppercase">
                                Loading Experience
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Canvas */}
                <canvas
                    ref={canvasRef}
                    className="max-w-full max-h-full transition-opacity duration-300"
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        opacity: isLoading ? 0 : 1,
                    }}
                />

                {/* Text Overlays - Clean Design */}
                {!isLoading && (
                    <>
                        {/* Hero */}
                        <motion.div
                            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 px-6"
                            style={{ opacity: titleOpacity, y: titleY }}
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-[-0.04em] text-center">
                                    <span className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">Zenith X</span>
                                </h1>
                            </motion.div>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="text-base sm:text-xl lg:text-2xl font-light tracking-[0.2em] text-white/40 mt-4 sm:mt-6"
                            >
                                PURE SOUND
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.8 }}
                                className="absolute bottom-16 sm:bottom-20 flex flex-col items-center"
                            >
                                <motion.div
                                    animate={{ y: [0, 8, 0] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                    className="flex flex-col items-center gap-3"
                                >
                                    <span className="text-[10px] text-white/25 uppercase tracking-[0.4em]">
                                        Scroll to explore
                                    </span>
                                    <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
                                </motion.div>
                            </motion.div>
                        </motion.div>

                        {/* Section 1 - Clean card */}
                        <motion.div
                            className="absolute left-4 sm:left-8 lg:left-16 xl:left-24 top-1/2 -translate-y-1/2 pointer-events-none z-10 w-[44%] sm:w-auto max-w-sm"
                            style={{ opacity: section1Opacity, x: section1X }}
                        >
                            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10">
                                <span className="text-[10px] text-amber-400/80 uppercase tracking-[0.25em] font-medium">
                                    Engineering
                                </span>
                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white leading-[1.15] mt-3">
                                    Precision
                                    <br />
                                    <span className="text-white/40">Engineering.</span>
                                </h2>
                                <p className="text-sm text-white/35 mt-4 leading-relaxed hidden sm:block">
                                    Aerospace-grade materials. Zero compromise.
                                </p>
                                <div className="flex gap-8 mt-6 sm:mt-8">
                                    <div>
                                        <span className="text-2xl sm:text-3xl font-light text-white tabular-nums">0.01</span>
                                        <span className="text-[10px] text-white/25 block mt-1 uppercase tracking-wider">mm tolerance</span>
                                    </div>
                                    <div>
                                        <span className="text-2xl sm:text-3xl font-light text-white tabular-nums">47</span>
                                        <span className="text-[10px] text-white/25 block mt-1 uppercase tracking-wider">components</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Section 2 - Clean card */}
                        <motion.div
                            className="absolute right-4 sm:right-8 lg:right-16 xl:right-24 top-1/2 -translate-y-1/2 pointer-events-none z-10 w-[44%] sm:w-auto max-w-sm"
                            style={{ opacity: section2Opacity, x: section2X }}
                        >
                            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10">
                                <div className="text-right">
                                    <span className="text-[10px] text-amber-400/80 uppercase tracking-[0.25em] font-medium">
                                        Technology
                                    </span>
                                </div>
                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white leading-[1.15] mt-3 text-right">
                                    Titanium
                                    <br />
                                    <span className="text-white/40">Drivers.</span>
                                </h2>
                                <p className="text-sm text-white/35 mt-4 leading-relaxed text-right hidden sm:block">
                                    50mm titanium-coated for pristine clarity.
                                </p>
                                <div className="flex gap-8 mt-6 sm:mt-8 justify-end">
                                    <div className="text-right">
                                        <span className="text-2xl sm:text-3xl font-light text-white tabular-nums">50</span>
                                        <span className="text-[10px] text-white/25 block mt-1 uppercase tracking-wider">mm drivers</span>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-2xl sm:text-3xl font-light text-white tabular-nums">40</span>
                                        <span className="text-[10px] text-white/25 block mt-1 uppercase tracking-wider">kHz range</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* CTA - Clean design */}
                        <motion.div
                            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 px-6"
                            style={{ opacity: ctaOpacity, y: ctaY }}
                        >
                            <div className="text-center">
                                <span className="inline-block text-[10px] text-amber-400/80 uppercase tracking-[0.3em] font-medium mb-6">
                                    Experience
                                </span>

                                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white glow">
                                    Hear Everything.
                                </h2>

                                <p className="text-white/35 text-base sm:text-lg mt-4 sm:mt-6 max-w-md mx-auto">
                                    Reveal details you&apos;ve never heard before.
                                </p>

                                <motion.button
                                    className="mt-8 sm:mt-10 px-10 sm:px-12 py-4 bg-white text-black font-semibold text-sm sm:text-base tracking-wide rounded-full 
                            relative overflow-hidden group pointer-events-auto"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <span className="relative z-10 flex items-center gap-3">
                                        Pre-Order Now
                                        <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </motion.button>

                                <p className="text-white/20 text-sm mt-4 tracking-wide">
                                    $549 USD — Limited Edition
                                </p>
                            </div>
                        </motion.div>
                    </>
                )}
            </div>
        </div>
    );
}
