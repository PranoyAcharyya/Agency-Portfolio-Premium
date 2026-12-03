import { useState } from 'react';
import { useSmoothScroll } from '@/hooks/use-smooth-scroll';
import { Preloader } from '@/components/Preloader';
import { Cursor } from '@/components/Cursor';
import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { Reveal } from '@/components/Reveal';
import { Marquee } from '@/components/Marquee';
import { Manifesto } from '@/components/Manifesto';
import { Work } from '@/components/Work';
import { Footer } from '@/components/Footer';
export default function Index() {
    const [ready, setReady] = useState(false);
    useSmoothScroll(ready);
    return <div className="relative min-h-screen bg-background font-sans text-foreground selection:bg-primary selection:text-primary-foreground">
    <Preloader onDone={() => setReady(true)}/>
    <Cursor />
    <div aria-hidden="true" className="grain"/>
    <Nav ready={ready}/>
    <main>
      <Hero ready={ready}/>
      <Reveal />
      <Marquee />
      <Manifesto />
      <Work />
    </main>
    <Footer />
  </div>;
}
