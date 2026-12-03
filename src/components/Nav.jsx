import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { usePageNavigation } from '@/App';
import { useClock } from '@/hooks/use-clock';
const links = [
    { label: 'Work', target: '/work' },
    { label: 'Studio', target: '/studio' },
    { label: 'Services', target: '/services' },
    { label: 'Contact', target: '/contact' },
];
function RollText({ children }) {
    return <span className="relative block overflow-hidden">
    <span className="block transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:-translate-y-full">{children}</span>
    <span className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:-translate-y-full">{children}</span>
  </span>;
}
export function Nav({ ready = true }) {
    const ref = useRef(null);
    const time = useClock();
    const navigateTo = usePageNavigation();
    useEffect(() => {
        if (!ready || !ref.current)
            return;
        const ctx = gsap.context(() => gsap.from('.nav-item', {
            yPercent: -120, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.06
        }), ref);
        return () => ctx.revert();
    }, [ready]);
    return <header ref={ref} className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-5 text-sm text-white mix-blend-difference md:px-8">
    <button type="button" onClick={() => navigateTo('/')} className="nav-item group text-base font-medium tracking-tight"><RollText>Halden©</RollText></button>
    <nav className="hidden items-center gap-10 md:flex">
      {links.map(link => <button key={link.label} type="button" onClick={() => navigateTo(link.target)} className="nav-item group"><RollText>{link.label}</RollText></button>)}
    </nav>
    <span className="nav-item hidden tabular-nums md:block">CPH {time}</span>
    <button type="button" onClick={() => navigateTo('/contact')} className="nav-item group md:hidden"><RollText>Contact</RollText></button>
  </header>;
}
