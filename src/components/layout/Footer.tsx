import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="inline-block mb-6">
            <span className="font-display font-bold text-2xl tracking-wider text-gradient">
              TEUA
            </span>
          </Link>
          <p className="text-foreground/60 max-w-sm">
            We are not raising students. We are raising a generation. A leadership movement for raising thinkers, builders, and problem-solvers.
          </p>
        </div>
        <div>
          <h3 className="font-bold mb-6 text-foreground/90">Navigation</h3>
          <ul className="space-y-4 text-sm text-foreground/60">
            <li><Link href="/about" className="hover:text-accent transition-colors">About</Link></li>
            <li><Link href="/program" className="hover:text-accent transition-colors">Program</Link></li>
            <li><Link href="/apply" className="hover:text-accent transition-colors">Apply</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-6 text-foreground/90">Legal</h3>
          <ul className="space-y-4 text-sm text-foreground/60">
            <li><Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-accent transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 mt-12 pt-8 border-t border-white/5 text-center text-sm text-foreground/40">
        © {new Date().getFullYear()} Toluwalope Eunice Unconventional Academy. All rights reserved.
      </div>
    </footer>
  );
}
