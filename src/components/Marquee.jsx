import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Asterisk } from 'lucide-react';
const words = ['Architecture', 'Interiors', 'Objects', 'Identity'];
function Row() {
    return (<div data-ev-id="ev_f1aee25d97" className="flex shrink-0 items-center">
			{words.map((w) => <span data-ev-id="ev_f7c5dbc6f3" key={w} className="flex items-center">
					<span data-ev-id="ev_a2cf96b640" className="px-[2vw]">{w}</span>
					<Asterisk className="h-[0.6em] w-[0.6em] text-primary" strokeWidth={2.5}/>
				</span>)}
		</div>);
}
export function Marquee() {
    const root = useRef(null);
    const track = useRef(null);
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const loop = gsap.to(track.current, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
            loop.totalTime(loop.duration() * 100);
            let dir = 1;
            ScrollTrigger.create({
                trigger: root.current,
                start: 'top bottom',
                end: 'bottom top',
                onUpdate: (self) => {
                    dir = self.direction;
                    const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 6);
                    gsap.timeline().
                        to(loop, { timeScale: dir * boost, duration: 0.2, overwrite: true }).
                        to(loop, { timeScale: dir, duration: 1.2, ease: 'power2.out' });
                }
            });
        }, root);
        return () => ctx.revert();
    }, []);
    return (<div data-ev-id="ev_deb1e72492" ref={root} aria-hidden="true" className="overflow-hidden border-y border-border py-6 md:py-8">
			<div data-ev-id="ev_aa8dd505a8" ref={track} className="flex w-max text-[13vw] font-medium uppercase leading-none tracking-[-0.06em] md:text-[8vw]">
        
				<Row />
				<Row />
			</div>
		</div>);
}
