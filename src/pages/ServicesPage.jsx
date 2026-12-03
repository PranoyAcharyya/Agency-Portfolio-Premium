import { PageShell } from '@/components/PageShell';
import { Services } from '@/components/Services';
export default function ServicesPage() {
    return <PageShell><section className="px-4 pb-10 pt-36 md:px-8 md:pt-44">
    <p className="mb-8 text-sm text-muted-foreground">(What we do)</p>
    <h1 className="text-[18vw] font-medium uppercase leading-[.82] tracking-[-.07em] md:text-[13vw]">Thoughtful <span className="text-primary">by design.</span></h1>
  </section><Services /></PageShell>;
}
