"use client";

import { useState, useEffect, useCallback } from "react";

export function useFullscreen() {
    const [isFullscreen, setIsFullscreen] = useState(false);

    // 1. The Listener (The Watcher)
    // We need to listen to all vendor-specific events to know if state changed
    useEffect(() => {
        const handleStateChange = () => {
            const doc = document as any;
            const isFull = !!(
                doc.fullscreenElement ||
                doc.webkitFullscreenElement ||
                doc.mozFullScreenElement ||
                doc.msFullscreenElement
            );
            setIsFullscreen(isFull);
        };

        const events = [
            "fullscreenchange",
            "webkitfullscreenchange",
            "mozfullscreenchange",
            "MSFullscreenChange"
        ];

        events.forEach(event => document.addEventListener(event, handleStateChange));

        // Check initial state
        handleStateChange();

        return () => {
            events.forEach(event => document.removeEventListener(event, handleStateChange));
        };
    }, []);

    // 2. The Trigger (The Force)
    const toggleFullscreen = useCallback(async () => {
        const doc = document as any;
        const elem = document.documentElement as any;

        try {
            // Check if currently full (using all prefixes)
            const isFull = doc.fullscreenElement || doc.webkitFullscreenElement || doc.mozFullScreenElement || doc.msFullscreenElement;

            if (!isFull) {
                // ENTER VOID
                if (elem.requestFullscreen) {
                    await elem.requestFullscreen();
                } else if (elem.webkitRequestFullscreen) { /* Safari */
                    await elem.webkitRequestFullscreen();
                } else if (elem.msRequestFullscreen) { /* IE11 */
                    await elem.msRequestFullscreen();
                } else if (elem.mozRequestFullScreen) { /* Firefox */
                    await elem.mozRequestFullScreen();
                }
            } else {
                // EJECT REALITY
                if (doc.exitFullscreen) {
                    await doc.exitFullscreen();
                } else if (doc.webkitExitFullscreen) { /* Safari */
                    await doc.webkitExitFullscreen();
                } else if (doc.msExitFullscreen) { /* IE11 */
                    await doc.msExitFullscreen();
                } else if (doc.mozCancelFullScreen) { /* Firefox */
                    await doc.mozCancelFullScreen();
                }
            }
        } catch (e) {
            console.error("Reality Anchor Error:", e);
            // Fallback: If it fails, force the state just for UI feedback
            setIsFullscreen(!isFullscreen);
        }
    }, [isFullscreen]);

    return { isFullscreen, toggleFullscreen };
}
