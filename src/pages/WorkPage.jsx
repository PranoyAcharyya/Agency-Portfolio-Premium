import { PageShell } from '@/components/PageShell';
import { Work } from '@/components/Work';
export default function WorkPage() {
    return <PageShell><section className="px-4 pb-12 pt-36 md:px-8 md:pt-44">
    <p className="mb-8 text-sm text-muted-foreground">(Selected work, 2023—2026)</p>
    <h1 className="text-[20vw] font-medium uppercase leading-[.8] tracking-[-.07em] md:text-[14vw]">Selected <span className="text-primary">Work.</span></h1>
    <p className="mt-10 max-w-xl text-lg text-muted-foreground md:ml-[50%]">A collection of spaces, objects and identities shaped by light, material and restraint.</p>
  </section><Work /></PageShell>;
}
