"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Particle {
    id: number;
    initialX: number;
    initialY: number;
    duration: number;
    delay: number;
    scale?: number;
    rotate?: number;
    type: "dna" | "pill" | "capsule";
}

export function DNAFlowBackground() {
    const [items, setItems] = useState<Particle[]>([]);

    useEffect(() => {
        // Generate visible items on client
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setItems(Array.from({ length: 8 }).map((_, i) => {
            const typeProb = Math.random();
            const type = typeProb < 0.4 ? "dna" : typeProb < 0.7 ? "pill" : "capsule";
            return {
                id: i,
                initialX: Math.random() * 100, // 0-100%
                initialY: Math.random() * 100, // 0-100%
                duration: 20 + Math.random() * 15, // Slow float
                delay: Math.random() * 5,
                scale: 0.8 + Math.random() * 0.5, // 0.8 - 1.3
                rotate: Math.random() * 360,
                type: type
            };
        }));
    }, []);

    // Removed -z-10 to ensure it sits on top of parent background if necessary, 
    // relying on parent container stacking or sibling z-index to keep it behind content.
    // Parent page.tsx has content at z-10, so z-0 here puts it behind content but above background.
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {items.map((item) => (
                <motion.div
                    key={item.id}
                    className="absolute"
                    initial={{
                        left: `${item.initialX}%`,
                        top: `${item.initialY}%`,
                        opacity: 0,
                        rotate: item.rotate
                    }}
                    animate={{
                        y: [0, -60, 0, 60, 0],
                        x: [0, 40, 0, -40, 0],
                        rotate: [item.rotate || 0, (item.rotate || 0) + 45, (item.rotate || 0) + 0],
                        opacity: [0.5, 1, 0.5], // Increased opacity significantly
                    }}
                    transition={{
                        duration: item.duration,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                        delay: item.delay,
                    }}
                >
                    {item.type === "dna" && (
                        // Colorful DNA Double Helix - High Contrast Blue/Purple
                        <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: `scale(${item.scale})` }}>
                            <path d="M30 10 Q60 50 30 90" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" /> {/* blue-600 */}
                            <path d="M70 10 Q40 50 70 90" stroke="#7c3aed" strokeWidth="8" strokeLinecap="round" /> {/* violet-600 */}
                            <line x1="35" y1="20" x2="65" y2="20" stroke="#4f46e5" strokeWidth="5" strokeLinecap="round" /> {/* indigo-600 */}
                            <line x1="30" y1="50" x2="70" y2="50" stroke="#4f46e5" strokeWidth="5" strokeLinecap="round" />
                            <line x1="35" y1="80" x2="65" y2="80" stroke="#4f46e5" strokeWidth="5" strokeLinecap="round" />
                        </svg>
                    )}

                    {item.type === "pill" && (
                        // Round Pill - High Contrast
                        <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: `scale(${item.scale})` }}>
                            <circle cx="50" cy="50" r="30" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="6" /> {/* indigo-100 fill, indigo-600 stroke */}
                            <path d="M30 50 L70 50" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" />
                        </svg>
                    )}

                    {item.type === "capsule" && (
                        // Capsule Shape - High Contrast
                        <svg width="70" height="70" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: `scale(${item.scale})` }}>
                            <rect x="25" y="10" width="50" height="80" rx="25" fill="#dbeafe" stroke="#2563eb" strokeWidth="6" /> {/* blue-100 fill, blue-600 stroke */}
                            <line x1="25" y1="50" x2="75" y2="50" stroke="#2563eb" strokeWidth="4" />
                        </svg>
                    )}
                </motion.div>
            ))}
        </div>
    );
}
