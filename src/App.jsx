import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router';
import gsap from 'gsap';
import Index from '@/pages/Index';
import WorkPage from '@/pages/WorkPage';
import StudioPage from '@/pages/StudioPage';
import ServicesPage from '@/pages/ServicesPage';
import ContactPage from '@/pages/ContactPage';
const NavigationContext = createContext(() => { });
export const usePageNavigation = () => useContext(NavigationContext);
function RouteFrame() {
    const location = useLocation();
    const frame = useRef(null);
    useLayoutEffect(() => {
        if (!frame.current)
            return;
        gsap.fromTo(frame.current, { y: 22, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.85, ease: 'expo.out', clearProps: 'transform,opacity'
        });
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [location.pathname]);
    return <div ref={frame} key={location.pathname}>
    <Routes location={location}>
      <Route path="/" element={<Index />}/>
      <Route path="/work" element={<WorkPage />}/>
      <Route path="/studio" element={<StudioPage />}/>
      <Route path="/services" element={<ServicesPage />}/>
      <Route path="/contact" element={<ContactPage />}/>
      <Route path="*" element={<Index />}/>
    </Routes>
  </div>;
}
export default function App() {
    const navigate = useNavigate();
    const curtain = useRef(null);
    const busy = useRef(false);
    const [transitioning, setTransitioning] = useState(false);
    const navigateTo = useCallback((to) => {
        if (busy.current || !to || to === window.location.pathname)
            return;
        busy.current = true;
        setTransitioning(true);
        const tl = gsap.timeline({
            onComplete: () => {
                navigate(to);
                window.setTimeout(() => {
                    gsap.to(curtain.current, {
                        scaleY: 0, transformOrigin: 'top', duration: 0.9, ease: 'expo.inOut',
                        onComplete: () => { busy.current = false; setTransitioning(false); }
                    });
                }, 80);
            }
        });
        tl.set(curtain.current, { display: 'block', scaleY: 0, transformOrigin: 'bottom' })
            .to(curtain.current, { scaleY: 1, duration: 0.75, ease: 'expo.inOut' });
    }, [navigate]);
    return <NavigationContext.Provider value={navigateTo}>
    <RouteFrame />
    <div ref={curtain} aria-hidden="true" className="page-curtain" style={{ display: 'none' }}>
      <span className="page-curtain__label">HALDEN© — STUDIO FOR QUIET FORM</span>
      <span className="page-curtain__line"/>
    </div>
    {transitioning && <span className="sr-only" aria-live="polite">Loading page</span>}
  </NavigationContext.Provider>;
}
