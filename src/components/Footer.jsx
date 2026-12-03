import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { Magnetic } from '@/components/Magnetic';
import { SplitChars } from '@/components/Split';
import { useClock } from '@/hooks/use-clock';
import { scrollToTarget } from '@/hooks/use-smooth-scroll';
const socials = ['Instagram', 'Are.na', 'LinkedIn'];
export function Footer() {
    const root = useRef(null);
    const time = useClock();
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.ft-line', {
                yPercent: 110,
                duration: 1.4,
                ease: 'expo.out',
                stagger: 0.1,
                scrollTrigger: { trigger: '.ft-heading', start: 'top 80%' }
            });
            gsap.from('.ft-char', {
                yPercent: 100,
                duration: 1.6,
                ease: 'expo.out',
                stagger: 0.05,
                scrollTrigger: { trigger: '.ft-mark', start: 'top 95%' }
            });
        }, root);
        return () => ctx.revert();
    }, []);
    return (<footer data-ev-id="ev_02cd30414e" ref={root} id="contact" className="relative overflow-hidden border-t border-border px-4 pt-32 md:px-8 md:pt-48">
			<div data-ev-id="ev_6999b59574" className="grid items-end gap-12 md:grid-cols-12 md:gap-8">
				<div data-ev-id="ev_900c92a36c" className="md:col-span-8">
					<p data-ev-id="ev_fa7dc8825a" className="mb-8 text-sm text-muted-foreground">(Contact)</p>
					<h2 data-ev-id="ev_34713e382a" className="ft-heading text-[13vw] font-medium leading-[0.88] tracking-[-0.06em] md:text-[7.5vw]">
						<span data-ev-id="ev_65f54697cb" className="block overflow-hidden pb-[0.05em]">
							<span data-ev-id="ev_46cbb00129" className="ft-line block">Have a quiet idea?</span>
						</span>
						<span data-ev-id="ev_15ec4fb0a1" className="block overflow-hidden pb-[0.05em]">
							<span data-ev-id="ev_09e6810901" className="ft-line block text-muted-foreground">Let’s talk.</span>
						</span>
					</h2>
					<a data-ev-id="ev_d71c9f8451" href="mailto:hello@halden.studio" className="group mt-10 inline-flex items-center gap-3 text-xl tracking-tight md:text-3xl">
            
						<span data-ev-id="ev_a28581cbd5" className="relative">
							hello@halden.studio
							<span data-ev-id="ev_3910fad4ff" className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-foreground transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:origin-left group-hover:scale-x-100"/>
						</span>
						<ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.25}/>
					</a>
				</div>
				<div data-ev-id="ev_c5f3a0e1cf" className="flex md:col-span-4 md:justify-end">
					<Magnetic>
						<a data-ev-id="ev_9dd1ba7b23" href="mailto:hello@halden.studio?subject=New%20project" className="group relative flex h-40 w-40 flex-col items-center justify-center gap-2 overflow-hidden rounded-full bg-primary text-primary-foreground md:h-52 md:w-52">
              
							<span data-ev-id="ev_48c652e180" className="absolute inset-0 translate-y-full rounded-full bg-foreground transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0"/>
							<span data-ev-id="ev_5e1f621161" className="relative text-base font-medium">Start a project</span>
							<ArrowUpRight className="relative h-6 w-6" strokeWidth={1.5}/>
						</a>
					</Magnetic>
				</div>
			</div>

			<div data-ev-id="ev_b00c294c1b" className="mt-24 grid grid-cols-2 gap-8 border-t border-border pt-8 text-sm md:mt-32 md:grid-cols-4">
				<div data-ev-id="ev_3d4cd5dd2b" className="flex flex-col gap-1">
					<span data-ev-id="ev_1297a7f4c9" className="text-muted-foreground">Studio</span>
					<span data-ev-id="ev_aa67a8c659">Strandgade 27B</span>
					<span data-ev-id="ev_c6f178e1ba">1401 Copenhagen</span>
				</div>
				<div data-ev-id="ev_e6251218e0" className="flex flex-col gap-1">
					<span data-ev-id="ev_d6798a75ed" className="text-muted-foreground">Social</span>
					{socials.map((s) => <a data-ev-id="ev_5c3c3b0ade" key={s} href="#" className="w-fit transition-colors hover:text-primary">
							{s}
						</a>)}
				</div>
				<div data-ev-id="ev_b54c4720aa" className="flex flex-col gap-1">
					<span data-ev-id="ev_dfc52dc8fa" className="text-muted-foreground">Local time</span>
					<span data-ev-id="ev_53677b36bc" className="tabular-nums">{time} CET</span>
				</div>
				<div data-ev-id="ev_c98a88b612" className="flex flex-col items-start gap-1 md:items-end">
					<span data-ev-id="ev_f4e0707b70" className="text-muted-foreground">© 2026 Halden</span>
					<button data-ev-id="ev_a1510c91c2" type="button" onClick={() => scrollToTarget(0)} className="transition-colors hover:text-primary">
						Back to top ↑
					</button>
				</div>
			</div>

			<p data-ev-id="ev_24834561d6" aria-hidden="true" className="ft-mark mt-10 flex select-none justify-between overflow-hidden text-[23vw] font-medium uppercase leading-[0.78] tracking-[-0.07em]">
        
				<SplitChars text="Halden" className="ft-char"/>
			</p>
		</footer>);
}
