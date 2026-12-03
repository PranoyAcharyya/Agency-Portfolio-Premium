import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import { SplitChars } from '@/components/Split';
import heroImg from '@/assets/generated/hero.webp';
export function Hero({ ready }) {
    const root = useRef(null);
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.set('.hero-char', { yPercent: 115 });
            gsap.set('.hero-fade', { opacity: 0, y: 24 });
            gsap.set('.hero-pill', { clipPath: 'inset(0% 50% 0% 50%)' });
            gsap.set('.hero-pill-img', { scale: 1.6 });
            const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
            gsap.to('.hero-line-1', { xPercent: -14, ease: 'none', scrollTrigger: st });
            gsap.to('.hero-line-2', { xPercent: 10, ease: 'none', scrollTrigger: st });
            gsap.to('.hero-meta', { opacity: 0, y: -40, ease: 'none', scrollTrigger: { ...st, end: '40% top' } });
        }, root);
        return () => ctx.revert();
    }, []);
    useEffect(() => {
        if (!ready)
            return;
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
            tl.to('.hero-char', { yPercent: 0, duration: 1.6, stagger: 0.06 }).
                to('.hero-pill', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' }, 0.25).
                to('.hero-pill-img', { scale: 1, duration: 2, ease: 'expo.inOut' }, 0.25).
                to('.hero-fade', { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, 0.7);
        }, root);
        return () => ctx.revert();
    }, [ready]);
    return (<section data-ev-id="ev_ac97d37507" ref={root} id="top" className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-4 pb-6 pt-24 md:px-8 md:pt-28">
			<div data-ev-id="ev_faa0ab4208" className="hero-meta grid grid-cols-2 gap-4 text-sm leading-snug text-muted-foreground md:grid-cols-12">
				<p data-ev-id="ev_8ff5d7d08e" className="hero-fade col-span-1 max-w-[16rem] text-pretty md:col-span-3">
					An independent studio for architecture, objects and identity.
				</p>
				<p data-ev-id="ev_291bcef9ba" className="hero-fade hidden md:col-span-3 md:col-start-7 md:block">
					Working between<br data-ev-id="ev_423c40e7d8"/>
					Copenhagen & Kyoto
				</p>
				<p data-ev-id="ev_f4307a4a90" className="hero-fade col-span-1 text-right md:col-span-3 md:col-start-10">
					Est. 2014<br data-ev-id="ev_2d037ec957"/>
					<span data-ev-id="ev_316ad4c0e1" className="text-foreground">Booking 2027</span>
				</p>
			</div>

			<h1 data-ev-id="ev_296aaf07a1" aria-label="Quiet Form" className="my-10 select-none text-[25vw] font-medium uppercase leading-[0.8] tracking-[-0.07em] md:text-[23vw]">
        
				<span data-ev-id="ev_7763003889" className="hero-line-1 block overflow-hidden pb-[0.06em]">
					<SplitChars text="Quiet" className="hero-char"/>
				</span>
				<span data-ev-id="ev_c2f0f7a363" className="hero-line-2 flex items-center justify-end gap-[2.5vw] overflow-hidden pb-[0.06em]">
					<span data-ev-id="ev_6ae82d224c" aria-hidden="true" className="hero-pill relative block h-[0.6em] w-[0.95em] overflow-hidden">
						<img data-ev-id="ev_496e0e0231" src={heroImg} alt="" className="hero-pill-img absolute inset-0 h-full w-full object-cover"/>
					</span>
					<span data-ev-id="ev_06bcf4f547" className="block">
						<SplitChars text="Form" className="hero-char"/>
					</span>
				</span>
			</h1>

			<div data-ev-id="ev_ccc0839665" className="hero-meta flex items-end justify-between gap-6 text-sm">
				<span data-ev-id="ev_86cd42fa2a" className="hero-fade flex items-center gap-2">
					<ArrowDown className="h-4 w-4 animate-bounce" strokeWidth={1.5}/>
					Scroll to explore
				</span>
				<span data-ev-id="ev_0d3c51d019" className="hero-fade hidden max-w-xs text-right text-pretty text-muted-foreground md:block">
					We design spaces, things and systems that ask for less — and give back more.
				</span>
			</div>
		</section>);
}
