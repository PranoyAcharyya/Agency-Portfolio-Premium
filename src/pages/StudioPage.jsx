import { PageShell } from '@/components/PageShell';
import { Manifesto } from '@/components/Manifesto';
import { Reveal } from '@/components/Reveal';
export default function StudioPage() {
    return <PageShell><section className="px-4 pb-16 pt-36 md:px-8 md:pt-44">
    <p className="mb-8 text-sm text-muted-foreground">(A little about us)</p>
    <h1 className="max-w-6xl text-[17vw] font-medium uppercase leading-[.82] tracking-[-.07em] md:text-[12vw]">A quieter <span className="text-primary">point</span> of view.</h1>
  </section><Reveal /><Manifesto /></PageShell>;
}
