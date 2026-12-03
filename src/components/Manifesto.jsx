import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { SplitWords } from '@/components/Split';
import studioImg from '@/assets/generated/studio.webp';
const text = 'We believe the most powerful spaces are the quiet ones. Every line we draw is a negotiation between light, material and restraint — until only the essential remains.';
const stats = [
    { value: 120, suffix: '+', label: 'Projects built' },
    { value: 12, suffix: '', label: 'Years of practice' },
    { value: 9, suffix: '', label: 'Awards' }
];
export function Manifesto() {
    const root = useRef(null);
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.mf-word', { opacity: 0.12 }, {
                opacity: 1,
                ease: 'none',
                stagger: 0.1,
                scrollTrigger: { trigger: '.mf-text', start: 'top 80%', end: 'bottom 45%', scrub: true }
            });
            gsap.fromTo('.mf-img', { yPercent: -12 }, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.mf-img-wrap', start: 'top bottom', end: 'bottom top', scrub: true } });
            gsap.from('.mf-img-wrap', {
                clipPath: 'inset(100% 0% 0% 0%)',
                duration: 1.6,
                ease: 'expo.inOut',
                scrollTrigger: { trigger: '.mf-img-wrap', start: 'top 85%' }
            });
            gsap.utils.toArray('.stat-num').forEach((el) => {
                gsap.from(el, {
                    textContent: 0,
                    snap: { textContent: 1 },
                    duration: 2,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: el, start: 'top 90%' }
                });
            });
        }, root);
        return () => ctx.revert();
    }, []);
    return (<section data-ev-id="ev_c3bff85512" ref={root} id="studio" className="px-4 py-32 md:px-8 md:py-48">
			<div data-ev-id="ev_e14733ecb5" className="grid gap-8 md:grid-cols-12">
				<p data-ev-id="ev_669558965d" className="text-sm text-muted-foreground md:col-span-3">(The studio)</p>
				<p data-ev-id="ev_eb30be6dd6" className="mf-text text-[8.5vw] font-medium leading-[1.02] tracking-[-0.045em] md:col-span-9 md:text-[4.6vw]">
					<SplitWords text={text} className="mf-word"/>
				</p>
			</div>

			<div data-ev-id="ev_8008ac87c2" className="mt-24 grid items-end gap-10 md:mt-40 md:grid-cols-12 md:gap-8">
				<div data-ev-id="ev_b5e99c6e8e" className="mf-img-wrap relative aspect-[3/2] overflow-hidden md:col-span-6 md:col-start-4">
					<img data-ev-id="ev_e9b82ceb37" src={studioImg} alt="A hand resting on textured plaster in a shaft of light" className="mf-img absolute inset-x-0 -top-[15%] h-[130%] w-full object-cover"/>
          
				</div>
				<div data-ev-id="ev_c85414bcef" className="flex flex-col gap-10 md:col-span-3 md:col-start-10">
					<p data-ev-id="ev_14b7d467e1" className="text-pretty text-muted-foreground">
						A team of eleven architects, makers and designers. We take on few projects at a time, so each one gets our full attention — from first sketch to the final door handle.
					</p>
					<div data-ev-id="ev_a2f1d82f9c" className="grid grid-cols-3 gap-4 border-t border-border pt-6">
						{stats.map((s) => <div data-ev-id="ev_aef04a21ba" key={s.label} className="flex flex-col gap-1">
								<span data-ev-id="ev_fe90c2e91b" className="text-3xl font-medium tracking-tight tabular-nums md:text-4xl">
									<span data-ev-id="ev_867e440864" className="stat-num">{s.value}</span>
									{s.suffix}
								</span>
								<span data-ev-id="ev_176c76fb00" className="text-xs text-muted-foreground">{s.label}</span>
							</div>)}
					</div>
				</div>
			</div>
		</section>);
}
