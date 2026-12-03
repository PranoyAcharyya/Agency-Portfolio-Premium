import { Cursor } from '@/components/Cursor';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
export function PageShell({ children }) {
    return <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary selection:text-primary-foreground">
    <Cursor /><div aria-hidden="true" className="grain"/><Nav /><main className="page-content">{children}</main><Footer />
  </div>;
}
