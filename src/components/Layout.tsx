import { ReactNode } from "react";
import { Link } from "wouter";
import { Instagram, Youtube, Music2, Twitter, MessageSquare } from "lucide-react";
import { SpaceBackground } from "@/components/SpaceBackground";
import EdgeShooters from "@/components/EdgeShooters";
import { AuthSection } from "@/components/AuthSection";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-[hsl(var(--void))] relative text-[hsl(var(--star))]">
      {/* Void-galaxy backdrop + effects (same as Coming Soon page) */}
      <SpaceBackground />
      <EdgeShooters fixed className="z-[3]" />

      {import.meta.env.DEV && (
        <section aria-label="Standalone HTML downloads" className="relative z-50 border-b border-cyan-400/40 bg-[#071727] px-4 py-5 text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold">Download standalone HTML files</h2>
              <p className="mt-1 text-sm text-slate-300">Each button saves one HTML file. Open it directly in your browser—no ZIP or installation.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/deepcast/deepcast.html?edition=compact"
                download="deepcast-compact.html"
                target="_blank"
                rel="noopener"
                className="rounded-md bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Download Deepcast HTML
              </a>
              <a
                href={`${import.meta.env.BASE_URL}space-worms-main-site.html`}
                download="space-worms-main-site.html"
                target="_blank"
                rel="noopener"
                className="rounded-md bg-white px-5 py-3 text-sm font-bold text-slate-950 hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Download Main Site HTML
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-[hsl(var(--line)_/_0.2)] bg-[rgba(12,24,58,0.82)] light:bg-[rgba(255,255,255,0.85)] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group transition-transform hover:scale-[1.02]">
            <img 
              src={(import.meta as any).env.BASE_URL + "sw-logo-chrome.png"} 
              alt="Space Worms" 
              className="h-12 object-contain drop-shadow-[0_0_15px_rgba(110,168,255,0.5)]"
              onError={(e) => {
                // Fallback to text if asset fails
                e.currentTarget.style.display = 'none';
                if (e.currentTarget.nextElementSibling) {
                  (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'block';
                }
              }}
            />
            <span className="font-display font-bold text-2xl tracking-[0.1em] text-[hsl(var(--star))]" style={{ display: 'none' }}>
              SPACE WORMS
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            <a href="#arsenal" className="font-mono text-sm uppercase tracking-[0.2em] text-[hsl(var(--dim))] hover:text-[hsl(var(--ion-hi))] transition-colors">Specimens</a>
            <a href="#transmissions" className="font-mono text-sm uppercase tracking-[0.2em] text-[hsl(var(--dim))] hover:text-[hsl(var(--ion-hi))] transition-colors">Transmissions</a>
            <a href="/deepcast/" className="font-mono text-sm uppercase tracking-[0.2em] text-[hsl(var(--pink))] hover:text-[hsl(var(--star))] transition-colors drop-shadow-[0_0_8px_hsl(var(--pink)/0.5)]">Deepcast</a>
          </nav>
          
          <div className="flex items-center gap-4 sm:gap-6">
            <AuthSection />
            <a href="/storefront/" data-testid="link-order-now" className="sw-order-glow inline-block border border-[hsl(var(--ion-hi)/0.85)] rounded bg-[rgba(9,5,24,0.7)] px-3 py-2 sm:px-6 sm:py-3 font-mono text-xs sm:text-sm tracking-[0.18em] sm:tracking-[0.2em] text-[hsl(var(--ion-hi))] uppercase whitespace-nowrap">
              Order Now
            </a>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col relative z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-[hsl(var(--line)_/_0.2)] bg-[rgba(12,24,58,0.92)] light:bg-[rgba(245,247,255,0.95)] pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
            <div className="max-w-md">
              <img
                src={(import.meta as any).env.BASE_URL + "sw-logo-chrome.png"}
                alt="Space Worms"
                className="h-14 object-contain mb-6 drop-shadow-[0_0_15px_rgba(110,168,255,0.5)]"
              />
              <p className="font-mono text-sm md:text-base leading-relaxed tracking-[0.05em] text-[hsl(var(--dim))]">
                Soft plastic bass baits engineered off-world. Sold direct, shipped from Earth. Every pack unlocks Deepcast.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-16">
              <div className="flex flex-col gap-4">
                <p className="font-mono text-sm uppercase tracking-[0.2em] text-[hsl(var(--ion-hi))] mb-2 opacity-80">Comms</p>
                <a href="#" className="font-sans text-base text-[hsl(var(--faint))] hover:text-[hsl(var(--star))] transition-colors flex items-center gap-3"><Instagram className="w-4 h-4" /> Instagram</a>
                <a href="#" className="font-sans text-base text-[hsl(var(--faint))] hover:text-[hsl(var(--star))] transition-colors flex items-center gap-3"><Music2 className="w-4 h-4" /> TikTok</a>
                <a href="#" className="font-sans text-base text-[hsl(var(--faint))] hover:text-[hsl(var(--star))] transition-colors flex items-center gap-3"><Youtube className="w-4 h-4" /> YouTube</a>
                <a href="#" className="font-sans text-base text-[hsl(var(--faint))] hover:text-[hsl(var(--star))] transition-colors flex items-center gap-3"><Twitter className="w-4 h-4" /> X</a>
                <a href="#comms" className="font-sans text-base text-[hsl(var(--faint))] hover:text-[hsl(var(--star))] transition-colors">Join the Signal ↑</a>
              </div>
              <div className="flex flex-col gap-4">
                <p className="font-mono text-sm uppercase tracking-[0.2em] text-[hsl(var(--ion-hi))] mb-2 opacity-80">Support & Community</p>
                <a href="#" className="font-sans text-base text-[hsl(var(--faint))] hover:text-[hsl(var(--star))] transition-colors">Shipping</a>
                <a href="#" className="font-sans text-base text-[hsl(var(--faint))] hover:text-[hsl(var(--star))] transition-colors">Returns</a>
                <a href="#" className="font-sans text-base text-[hsl(var(--faint))] hover:text-[hsl(var(--star))] transition-colors">Contact</a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-[hsl(var(--line)_/_0.1)] flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="font-mono text-sm uppercase tracking-[0.1em] text-[hsl(var(--dim))] opacity-60 text-center md:text-left">
              © 2027 Space Worms. All rights reserved across known galaxies.
            </p>
            <p className="font-mono text-sm uppercase tracking-[0.1em] text-[hsl(var(--dim))] opacity-60">
              Alien specimens. Real results.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
