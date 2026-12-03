import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { projects } from '@/data/content';
export function Work() {
    const root = useRef(null);
    const track = useRef(null);
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const el = track.current;
            if (!el)
                return;
            const distance = () => el.scrollWidth - window.innerWidth;
            const tween = gsap.to(el, {
                x: () => -distance(),
                ease: 'none',
                scrollTrigger: {
                    trigger: root.current,
                    start: 'top top',
                    end: () => `+=${distance()}`,
                    pin: true,
                    scrub: 1,
                    invalidateOnRefresh: true
                }
            });
            gsap.to('.work-progress', {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true }
            });
            gsap.utils.toArray('.work-card').forEach((card) => {
                const img = card.querySelector('.work-img');
                gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
                gsap.from(card.querySelectorAll('.work-meta'), {
                    yPercent: 100,
                    opacity: 0,
                    duration: 1,
                    ease: 'expo.out',
                    stagger: 0.08,
                    scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 85%' }
                });
            });
        }, root);
        return () => ctx.revert();
    }, []);
    return (<section data-ev-id="ev_0e725e89c3" ref={root} id="work" className="relative h-[100svh] overflow-hidden">
			<div data-ev-id="ev_4508c5277b" ref={track} className="flex h-full w-max items-center gap-[5vw] px-4 md:px-8">
				<div data-ev-id="ev_101b45517c" className="flex h-[70svh] w-[82vw] shrink-0 flex-col justify-between md:w-[38vw]">
					<p data-ev-id="ev_e3ad546387" className="text-sm text-muted-foreground">(Selected work, 2023—2026)</p>
					<h2 data-ev-id="ev_d9ffa88293" className="text-[19vw] font-medium uppercase leading-[0.82] tracking-[-0.07em] md:text-[10vw]">
						Selected
						<br data-ev-id="ev_d0afa9fe91"/>
						<span data-ev-id="ev_29c8e63e73" className="text-primary">Work</span>
					</h2>
					<p data-ev-id="ev_c7bc74037b" className="max-w-xs text-pretty text-muted-foreground">
						Four recent projects — buildings, rooms and objects that share a single obsession: doing more with less.
					</p>
				</div>

				{projects.map((p) => <article data-ev-id="ev_6c0b4282d8" key={p.title} data-cursor="View" className="work-card group flex w-[74vw] shrink-0 flex-col gap-4 md:w-[29vw]">
						<div data-ev-id="ev_42ca12178f" className="relative aspect-[4/5] overflow-hidden bg-muted">
							<img data-ev-id="ev_91c56ce877" src={p.image} alt={p.alt} loading="lazy" className="work-img absolute inset-y-0 left-[-10%] h-full w-[120%] max-w-none object-cover grayscale transition-[filter] duration-700 group-hover:grayscale-0"/>
            
						</div>
						<div data-ev-id="ev_2d698fb2cd" className="flex items-baseline justify-between gap-4 overflow-hidden border-t border-border pt-3">
							<h3 data-ev-id="ev_e96032876c" className="work-meta text-xl font-medium tracking-tight md:text-2xl">{p.title}</h3>
							<span data-ev-id="ev_ed9aa46369" className="work-meta text-sm text-muted-foreground">
								{p.type} — {p.year}
							</span>
						</div>
					</article>)}
				<div data-ev-id="ev_e523cd42b2" className="w-[6vw] shrink-0"/>
			</div>

			<div data-ev-id="ev_9ba9e1b58e" className="absolute inset-x-4 bottom-6 h-px bg-border md:inset-x-8">
				<div data-ev-id="ev_99287cffa7" className="work-progress h-full w-full origin-left scale-x-0 bg-foreground"/>
			</div>
		</section>);
}
