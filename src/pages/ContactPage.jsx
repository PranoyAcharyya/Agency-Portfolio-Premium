import { ArrowUpRight } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
export default function ContactPage() {
    return <PageShell><section className="flex min-h-[85svh] flex-col justify-end px-4 pb-20 pt-40 md:px-8 md:pb-28">
    <p className="mb-8 text-sm text-muted-foreground">(Start a conversation)</p>
    <h1 className="max-w-6xl text-[17vw] font-medium leading-[.82] tracking-[-.07em] md:text-[12vw]">Have a quiet idea?<br /><span className="text-muted-foreground">Let’s talk.</span></h1>
    <a href="mailto:hello@halden.studio" className="mt-12 flex w-fit items-center gap-4 border-b border-border pb-3 text-xl md:text-3xl">hello@halden.studio <ArrowUpRight /></a>
  </section></PageShell>;
}
