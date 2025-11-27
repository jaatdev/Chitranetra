"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type SectionType = "hero" | "features" | "demo" | "pricing" | "footer";

interface ScrollContextType {
    scrollY: number;
    currentSection: SectionType;
    scrollProgress: number; // 0 to 1
}

const ScrollContext = createContext<ScrollContextType>({
    scrollY: 0,
    currentSection: "hero",
    scrollProgress: 0,
});

export const useScrollContext = () => useContext(ScrollContext);

export const ScrollProvider = ({ children }: { children: ReactNode }) => {
    const [scrollY, setScrollY] = useState(0);
    const [currentSection, setCurrentSection] = useState<SectionType>("hero");
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;

            setScrollY(y);
            setScrollProgress(totalHeight > 0 ? y / totalHeight : 0);

            // Section detection based on viewport height
            const vh = window.innerHeight;

            if (y < vh * 0.8) setCurrentSection("hero");
            else if (y < vh * 2.5) setCurrentSection("features");
            else if (y < vh * 3.5) setCurrentSection("demo");
            else if (y < vh * 4.5) setCurrentSection("pricing");
            else setCurrentSection("footer");
        };

        // Initial call
        handleScroll();

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <ScrollContext.Provider value={{ scrollY, currentSection, scrollProgress }}>
            {children}
        </ScrollContext.Provider>
    );
};
