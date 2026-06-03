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
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-background transition-shadow ${
          scrolled ? "shadow-[0_2px_18px_rgba(0,0,0,0.05)] border-b border-border" : "border-b border-transparent"
        }`}
      >
        <div className="container-prose flex h-16 lg:h-20 items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary/10 text-primary">
              <Leaf className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display font-extrabold text-base text-primary">
                Dev Homoeopathic
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                Medical Store & Clinic
              </span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-10">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-foreground/75 hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href={`tel:${PHONE}`}
            className="hidden lg:inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold hover:bg-fresh transition-colors"
          >
            <Phone className="h-4 w-4" /> Call {PHONE}
          </a>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden grid h-10 w-10 place-items-center rounded-md text-primary"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t border-border bg-background">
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
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-background border-t border-border grid grid-cols-2">
        <a
          href={`tel:${PHONE}`}
          className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold bg-primary text-primary-foreground"
        >
          <Phone className="h-4 w-4" /> Call
        </a>
        <a
          href={WA}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold bg-[var(--whatsapp)] text-white"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
      </div>
    </>
  );
}
