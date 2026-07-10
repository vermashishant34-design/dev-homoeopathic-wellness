import { useEffect, useState } from "react";
import { Menu, X, Phone, MessageCircle, Leaf } from "lucide-react";

const links = [
  { href: "#top", label: "Home" },
  { href: "#store", label: "Store" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

const PHONE = "9838722334";
const WA = "https://wa.me/919838722334";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl border-b border-black/5 shadow-[0_2px_20px_rgba(0,0,0,0.04)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="container-prose flex h-18 lg:h-20 items-center justify-between py-3">
          <a href="#top" className="flex items-center gap-2.5">
            <span
              className={`grid h-10 w-10 place-items-center rounded-full transition-colors ${
                overHero ? "bg-white/15 text-white backdrop-blur-md" : "bg-primary/15 text-deep"
              }`}
            >
              <Leaf className="h-5 w-5" />
            </span>
            <span
              className={`font-display font-extrabold text-base tracking-tight ${
                overHero ? "text-white" : "text-deep"
              }`}
            >
              Dev Homoeopathic
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-9">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`text-[13px] font-medium tracking-[0.05em] transition-colors ${
                  overHero ? "text-white/85 hover:text-white" : "text-foreground/75 hover:text-deep"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className={`pill border-2 transition-colors ${
                overHero
                  ? "border-white/40 text-white hover:bg-white/10"
                  : "border-primary text-deep hover:bg-primary/10"
              }`}
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a
              href={`tel:${PHONE}`}
              className="pill bg-warm text-white hover:brightness-110 transition-all shadow-[0_8px_24px_rgba(255,109,0,0.35)]"
            >
              <Phone className="h-4 w-4" /> {PHONE}
            </a>
          </div>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className={`lg:hidden grid h-10 w-10 place-items-center rounded-full ${
              overHero ? "bg-white/15 text-white backdrop-blur-md" : "bg-secondary text-deep"
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-black/5">
            <div className="container-prose py-4 flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-sm font-medium text-foreground/85"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Mobile sticky bottom bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-black/5 grid grid-cols-2">
        <a
          href={`tel:${PHONE}`}
          className="flex items-center justify-center gap-2 py-3.5 text-sm font-bold bg-warm text-white"
        >
          <Phone className="h-4 w-4" /> Call
        </a>
        <a
          href={WA}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3.5 text-sm font-bold bg-[var(--whatsapp)] text-white"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
      </div>
    </>
  );
}
