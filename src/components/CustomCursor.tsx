"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 30, stiffness: 500 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        // Only on desktop with fine pointer
        const isFinePointer = window.matchMedia("(pointer: fine)").matches;
        const isLargeScreen = window.innerWidth >= 768;

        if (isFinePointer && isLargeScreen) {
            setIsVisible(true);
        }

        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const addHoverListeners = () => {
            const elements = document.querySelectorAll("a, button, [data-cursor-hover]");
            elements.forEach((el) => {
                el.addEventListener("mouseenter", () => setIsHovering(true));
                el.addEventListener("mouseleave", () => setIsHovering(false));
            });
        };

        if (isFinePointer && isLargeScreen) {
            window.addEventListener("mousemove", moveCursor);
            addHoverListeners();

            const observer = new MutationObserver(addHoverListeners);
            observer.observe(document.body, { childList: true, subtree: true });

            return () => {
                window.removeEventListener("mousemove", moveCursor);
                observer.disconnect();
            };
        }
    }, [cursorX, cursorY]);

    if (!isVisible) return null;

    return (
        <>
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference hidden md:block"
                style={{ x: cursorXSpring, y: cursorYSpring }}
            >
                <motion.div
                    className="relative -translate-x-1/2 -translate-y-1/2"
                    animate={{ scale: isHovering ? 2 : 1 }}
                    transition={{ duration: 0.15 }}
                >
                    <div className="w-2.5 h-2.5 bg-white rounded-full" />
                </motion.div>
            </motion.div>

            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9998] hidden md:block"
                style={{ x: cursorXSpring, y: cursorYSpring }}
            >
                <motion.div
                    className="relative -translate-x-1/2 -translate-y-1/2"
                    animate={{ scale: isHovering ? 1.3 : 1, opacity: isHovering ? 0 : 0.4 }}
                    transition={{ duration: 0.2 }}
                >
                    <div className="w-6 h-6 border border-white/25 rounded-full" />
                </motion.div>
            </motion.div>
        </>
    );
}
