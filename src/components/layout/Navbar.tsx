import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/[0.02] backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-display font-bold text-xl tracking-wider text-gradient">
            TEUA
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
          <Link href="/about" className="hover:text-accent transition-colors">About</Link>
          <Link href="/program" className="hover:text-accent transition-colors">Program</Link>
          <Link href="/apply">
            <Button size="sm" className="ml-4">Apply Now</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
