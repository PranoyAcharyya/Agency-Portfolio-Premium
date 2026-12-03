import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
export function Preloader({ onDone }) {
    const root = useRef(null);
    const count = useRef(null);
    const doneRef = useRef(onDone);
    doneRef.current = onDone;
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const counter = { v: 0 };
            const tl = gsap.timeline();
            tl.from('.pl-word', { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.08 }).
                to(counter, {
                v: 100,
                duration: 2.2,
                ease: 'power3.inOut',
                onUpdate: () => {
                    if (count.current)
                        count.current.textContent = String(Math.round(counter.v)).padStart(3, '0');
                }
            }, 0).
                to('.pl-bar', { scaleX: 1, duration: 2.2, ease: 'power3.inOut' }, 0).
                to('.pl-inner', { yPercent: -110, duration: 0.7, ease: 'expo.in', stagger: 0.04 }).
                to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.2, ease: 'expo.inOut' }, '-=0.15').
                call(() => doneRef.current(), [], '-=0.75').
                set(root.current, { display: 'none' });
        }, root);
        return () => ctx.revert();
    }, []);
    return (<div data-ev-id="ev_4489e133f5" ref={root} className="fixed inset-0 z-[80] flex flex-col justify-between bg-foreground p-4 text-background md:p-8" style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>
      
			<div data-ev-id="ev_7b27143c54" className="flex justify-between overflow-hidden text-sm">
				<span data-ev-id="ev_8afda7cee7" className="pl-inner block">
					<span data-ev-id="ev_34dca323c0" className="pl-word inline-block">Halden©</span>
				</span>
				<span data-ev-id="ev_291f769a94" className="pl-inner block">
					<span data-ev-id="ev_e4bbef8660" className="pl-word inline-block">Studio for quiet form</span>
				</span>
			</div>

			<div data-ev-id="ev_4ecefe4325" className="flex flex-col gap-6">
				<div data-ev-id="ev_e0c380ef78" className="flex items-end justify-between gap-4 overflow-hidden">
					<span data-ev-id="ev_060b985368" className="pl-inner block max-w-[14rem] text-sm leading-snug">
						<span data-ev-id="ev_414c351a03" className="pl-word inline-block">Architecture, interiors, objects & identity — since 2014.</span>
					</span>
					<span data-ev-id="ev_3e476ff891" className="pl-inner block text-[28vw] font-medium leading-[0.8] tracking-[-0.07em] tabular-nums md:text-[18vw]">
						<span data-ev-id="ev_eb8a98822f" ref={count} className="pl-word inline-block">
							000
						</span>
					</span>
				</div>
				<div data-ev-id="ev_68fffb2481" className="h-px w-full bg-background/15">
					<div data-ev-id="ev_8822a42884" className="pl-bar h-full w-full origin-left scale-x-0 bg-background"/>
				</div>
			</div>
		</div>);
}
