import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
let lenis = null;
export function scrollToTarget(target) {
    if (lenis) {
        lenis.scrollTo(target, { duration: 1.8, easing: (t) => 1 - Math.pow(1 - t, 4) });
        return;
    }
    if (typeof target === 'number')
        window.scrollTo({ top: target, behavior: 'smooth' });
    else
        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
}
export function useSmoothScroll(active) {
    useEffect(() => {
        history.scrollRestoration = 'manual';
        window.scrollTo(0, 0);
        const instance = new Lenis({
            duration: 1.25,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });
        lenis = instance;
        instance.on('scroll', ScrollTrigger.update);
        const raf = (time) => instance.raf(time * 1000);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);
        return () => {
            gsap.ticker.remove(raf);
            instance.destroy();
            lenis = null;
        };
    }, []);
    useEffect(() => {
        if (!lenis)
            return;
        if (active) {
            lenis.start();
            const id = window.setTimeout(() => ScrollTrigger.refresh(), 100);
            return () => window.clearTimeout(id);
        }
        lenis.stop();
    }, [active]);
}
