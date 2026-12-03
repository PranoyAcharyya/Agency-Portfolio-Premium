import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/content';
export function Services() {
    const root = useRef(null);
    const float = useRef(null);
    const [active, setActive] = useState(null);
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.svc-title', {
                yPercent: 110,
                duration: 1.4,
                ease: 'expo.out',
                stagger: 0.1,
                scrollTrigger: { trigger: '.svc-list', start: 'top 80%' }
            });
            gsap.from('.svc-line', {
                scaleX: 0,
                duration: 1.4,
                ease: 'expo.inOut',
                stagger: 0.1,
                scrollTrigger: { trigger: '.svc-list', start: 'top 85%' }
            });
        }, root);
        return () => ctx.revert();
    }, []);
    useEffect(() => {
        const el = float.current;
        if (!el)
            return;
        gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 });
        const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'power3' });
        const move = (e) => {
            xTo(e.clientX);
            yTo(e.clientY);
        };
        window.addEventListener('mousemove', move);
        return () => window.removeEventListener('mousemove', move);
    }, []);
    useEffect(() => {
        if (!float.current)
            return;
        gsap.to(float.current, {
            scale: active === null ? 0 : 1,
            rotate: active === null ? -8 : 0,
            duration: 0.6,
            ease: 'expo.out'
        });
    }, [active]);
    return (<section data-ev-id="ev_4ebbf93d40" ref={root} id="services" className="px-4 py-32 md:px-8 md:py-48">
			<div data-ev-id="ev_88577fe973" className="mb-12 flex items-end justify-between gap-6 md:mb-16">
				<p data-ev-id="ev_8df462a15f" className="text-sm text-muted-foreground">(Services)</p>
				<p data-ev-id="ev_d392eb0726" className="max-w-xs text-right text-sm text-muted-foreground">Four disciplines. One sensibility.</p>
			</div>

			<ul data-ev-id="ev_ce4a015698" className="svc-list relative">
				{services.map((s, i) => <li data-ev-id="ev_684c9fff86" key={s.name} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} className="group relative flex items-center justify-between gap-6 overflow-hidden py-5 md:py-7">
          
						<span data-ev-id="ev_ea54d58ea9" className="svc-line absolute inset-x-0 top-0 h-px origin-left bg-border"/>
						<span data-ev-id="ev_f0cab766dd" className="absolute inset-0 origin-bottom scale-y-0 bg-primary transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100"/>
						<span data-ev-id="ev_d1f5fd16ad" className="relative block overflow-hidden">
							<h3 data-ev-id="ev_08bae8e52a" className="svc-title text-[12vw] font-medium uppercase leading-[0.9] tracking-[-0.06em] transition-[transform,color] duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-x-4 group-hover:text-primary-foreground md:text-[7vw]">
								{s.name}
							</h3>
						</span>
						<span data-ev-id="ev_5b77c7f6b7" className="relative hidden items-center gap-6 md:flex">
							<span data-ev-id="ev_a240ae7733" className="max-w-[16rem] text-right text-sm text-muted-foreground transition-colors duration-500 group-hover:text-primary-foreground">
								{s.desc}
							</span>
							<ArrowUpRight className="h-8 w-8 transition-transform duration-500 group-hover:rotate-45 group-hover:text-primary-foreground" strokeWidth={1.25}/>
            
						</span>
					</li>)}
				<li data-ev-id="ev_a5c0c971f2" aria-hidden="true" className="svc-line h-px origin-left bg-border"/>
			</ul>

			<div data-ev-id="ev_2c401feae0" ref={float} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[22vw] w-[17vw] overflow-hidden md:block">
        
				{services.map((s, i) => <img data-ev-id="ev_cf55561253" key={s.name} src={s.image} alt="" className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 ${active === i ? 'scale-100 opacity-100' : 'scale-110 opacity-0'}`}/>)}
			</div>
		</section>);
}
