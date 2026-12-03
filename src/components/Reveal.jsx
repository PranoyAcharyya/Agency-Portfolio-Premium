import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import heroImg from '@/assets/generated/hero.webp';
export function Reveal() {
    const root = useRef(null);
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: { trigger: root.current, start: 'top top', end: '+=130%', pin: true, scrub: 1 }
            });
            tl.fromTo('.reveal-frame', { clipPath: 'inset(24% 30% 24% 30%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut' }).
                fromTo('.reveal-img', { scale: 1.45 }, { scale: 1, ease: 'power2.inOut' }, 0).
                fromTo('.reveal-side-l', { xPercent: 0 }, { xPercent: -120, opacity: 0, ease: 'power2.in' }, 0).
                fromTo('.reveal-side-r', { xPercent: 0 }, { xPercent: 120, opacity: 0, ease: 'power2.in' }, 0).
                fromTo('.reveal-caption', { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: 'power2.out' }, 0.6);
        }, root);
        return () => ctx.revert();
    }, []);
    return (<section data-ev-id="ev_9eb3c0febe" ref={root} className="relative h-[100svh] overflow-hidden">
			<div data-ev-id="ev_86b40b7041" className="pointer-events-none absolute inset-0 flex items-center justify-between px-4 text-[9vw] font-medium uppercase leading-none tracking-[-0.06em] md:px-8 md:text-[6vw]">
				<span data-ev-id="ev_12bdc90386" className="reveal-side-l">Mono</span>
				<span data-ev-id="ev_f3d4ec83b8" className="reveal-side-r">lith</span>
			</div>
			<div data-ev-id="ev_25c79a263c" data-cursor="Explore" className="reveal-frame absolute inset-0 will-change-[clip-path]">
				<img data-ev-id="ev_ae78dcb222" src={heroImg} alt="Monolithic concrete house rising from a foggy plain at dusk" className="reveal-img h-full w-full object-cover"/>
				<div data-ev-id="ev_eef110492a" className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent"/>
				<div data-ev-id="ev_cd49d9f36e" className="reveal-caption absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-4 md:p-8">
					<h2 data-ev-id="ev_487174e12d" className="text-[10vw] font-medium leading-[0.85] tracking-[-0.06em] md:text-[6vw]">Monolith House</h2>
					<p data-ev-id="ev_c130be23e5" className="text-right text-sm text-foreground/80">
						Jutland, Denmark<br data-ev-id="ev_41840c1eb0"/>
						Completed 2025
					</p>
				</div>
			</div>
		</section>);
}
