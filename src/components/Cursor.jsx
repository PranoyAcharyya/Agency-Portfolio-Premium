import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
export function Cursor() {
    const dot = useRef(null);
    const label = useRef(null);
    const [text, setText] = useState('');
    useEffect(() => {
        if (window.matchMedia('(pointer: coarse)').matches)
            return;
        const el = dot.current;
        const lb = label.current;
        if (!el || !lb)
            return;
        gsap.set([el, lb], { xPercent: -50, yPercent: -50 });
        const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' });
        const lxTo = gsap.quickTo(lb, 'x', { duration: 0.45, ease: 'power3' });
        const lyTo = gsap.quickTo(lb, 'y', { duration: 0.45, ease: 'power3' });
        let hovering = false;
        const move = (e) => {
            xTo(e.clientX);
            yTo(e.clientY);
            lxTo(e.clientX);
            lyTo(e.clientY);
        };
        const over = (e) => {
            const target = e.target?.closest('[data-cursor]');
            if (target && !hovering) {
                hovering = true;
                setText(target.dataset.cursor ?? '');
                gsap.set(el, { mixBlendMode: 'normal' });
                gsap.to(el, { scale: 8, backgroundColor: '#ff5a1f', duration: 0.6, ease: 'expo.out' });
                gsap.to(lb, { opacity: 1, scale: 1, duration: 0.4, ease: 'expo.out' });
            }
            else if (!target && hovering) {
                hovering = false;
                gsap.to(el, {
                    scale: 1,
                    backgroundColor: '#ffffff',
                    duration: 0.5,
                    ease: 'expo.out',
                    onComplete: () => {
                        gsap.set(el, { mixBlendMode: 'difference' });
                    }
                });
                gsap.to(lb, { opacity: 0, scale: 0.6, duration: 0.3 });
            }
        };
        window.addEventListener('mousemove', move);
        window.addEventListener('mouseover', over);
        return () => {
            window.removeEventListener('mousemove', move);
            window.removeEventListener('mouseover', over);
        };
    }, []);
    return (<>
			<div data-ev-id="ev_619f6995b7" ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-3 w-3 rounded-full bg-white mix-blend-difference md:block"/>
      
			<span data-ev-id="ev_460161a853" ref={label} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[71] hidden scale-50 text-xs font-medium uppercase tracking-wide text-primary-foreground opacity-0 md:block">
        
				{text}
			</span>
		</>);
}
