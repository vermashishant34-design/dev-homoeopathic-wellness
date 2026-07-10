import { createFileRoute } from "@tanstack/react-router";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ArrowUpRight,
  Truck,
  Pill,
  CalendarCheck,
  HelpCircle,
  Leaf,
  Sparkles,
  ShieldCheck,
  BadgePercent,
  MoonStar,
  PackageCheck,
  Heart,
  Star,
} from "lucide-react";
import storeAsset from "@/assets/store.png.asset.json";
import { SiteNav } from "@/components/site/SiteNav";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";

const PHONE = "9838722334";
const WA_BASE = "https://wa.me/919838722334";
const wa = (msg: string) => `${WA_BASE}?text=${encodeURIComponent(msg)}`;
const ADDRESS =
  "Ram Ashrey Square, Matiyari, opposite Citycart, Adarsh Nagar Chauraha, Chinhat, Lucknow, Uttar Pradesh 226028";
const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(
  "Ram Ashrey Square Matiyari Chinhat Lucknow 226028",
)}&output=embed`;

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Pharmacy", "LocalBusiness"],
  name: "Dev Homoeopathic Medical Store & Clinic",
  telephone: "+91-9838722334",
  priceRange: "₹₹",
  image: storeAsset.url,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ram Ashrey Square, Matiyari, Opposite Citycart, Adarsh Nagar Chauraha",
    addressLocality: "Chinhat, Lucknow",
    addressRegion: "Uttar Pradesh",
    postalCode: "226028",
    addressCountry: "IN",
  },
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    opens: "09:00",
    closes: "23:00",
  }],
  areaServed: "Lucknow",
  description:
    "Homeopathic medical store in Chinhat, Lucknow offering Indian and German medicines, free home delivery and heavy discount.",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dev Homoeopathic Medical Store & Clinic — Chinhat, Lucknow" },
      {
        name: "description",
        content:
          "Trusted homeopathic medical store in Lucknow (Chinhat). Indian & German medicines, free home delivery, 10–20% off. Call 9838722334.",
      },
      { property: "og:title", content: "Dev Homoeopathic Medical Store & Clinic — Lucknow" },
      {
        property: "og:description",
        content: "Indian & German homeopathic medicines. Free home delivery. Heavy discount.",
      },
      { property: "og:url", content: "/" },
      { property: "og:image", content: storeAsset.url },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusinessJsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground overflow-x-clip">
      <SiteNav />
      <main className="pb-20 lg:pb-0">
        <Hero />
        <Marquee />
        <Offers />
        <StorePhotos />
        <About />
        <Services />
        <Trust />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section className="relative hero-mesh min-h-[100vh] overflow-hidden">
      {/* Glow blobs */}
      <span className="blob blob-drift w-[520px] h-[520px] bg-[#00c853] opacity-25 top-[-120px] left-[-140px]" aria-hidden />
      <span className="blob blob-drift w-[420px] h-[420px] bg-[#ffd600] opacity-20 top-[20%] right-[-120px]" aria-hidden style={{ animationDelay: "2s" }} />
      <span className="blob blob-drift w-[380px] h-[380px] bg-[#c8f5d0] opacity-40 bottom-[10%] left-[15%]" aria-hidden style={{ animationDelay: "4s" }} />

      <div className="relative container-prose pt-32 lg:pt-40 pb-24 text-center flex flex-col items-center">
        {/* Bouncing tag */}
        <span className="tag-bounce glass rounded-full px-4 py-2 text-xs font-semibold text-deep flex items-center gap-2 shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
          <span className="text-base leading-none">🌿</span>
          Lucknow's Most Trusted Homeopathic Store
        </span>

        {/* Massive headline */}
        <h1 className="mt-8 display-xl text-white fade-up">
          Natural
          <br />
          Healing
          <br />
          <span className="text-[#00e676]">Delivered.</span>
        </h1>

        <p className="mt-8 max-w-2xl text-white/75 text-base lg:text-lg fade-up-d1">
          Indian &amp; German Homoeopathic Medicines · Free Home Delivery · 10–20% Off
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row gap-3 fade-up-d2">
          <a
            href={wa("Hello, I would like to enquire about a medicine.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00c853] text-[#0d1f10] font-bold px-9 py-4 text-sm hover:brightness-110 hover:scale-[1.02] transition-all shadow-[0_16px_40px_rgba(0,200,83,0.45)]"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp Now
          </a>
          <a
            href={`tel:${PHONE}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-deep font-bold px-9 py-4 text-sm hover:scale-[1.02] transition-transform shadow-[0_16px_40px_rgba(0,0,0,0.18)]"
          >
            <Phone className="h-4 w-4" /> Call {PHONE}
          </a>
        </div>

        {/* Floating mini glass cards */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 w-full max-w-4xl fade-up-d3">
          <MiniCard delay="float-1" icon="📅" title="Appointment" sub="WhatsApp to book" />
          <MiniCard delay="float-2" icon="🚚" title="Free Delivery" sub="Across Lucknow" />
          <MiniCard delay="float-3" icon="💊" title="Medicine Check" sub="All brands in stock" />
          <MiniCard delay="float-4" icon="❓" title="Any Query" sub="We answer instantly" />
        </div>
      </div>

      {/* Overlapping badge strips */}
      <div className="relative container-prose flex flex-wrap justify-center gap-3 -mb-6 pb-8 lg:-mb-8 z-10">
        <span className="pill bg-[#ffd600] text-[#0d1f10] shadow-[0_12px_30px_rgba(255,214,0,0.4)] font-bold">
          🎉 10% to 20% OFF on All Medicines
        </span>
        <span className="pill bg-[#00c853] text-[#0d1f10] shadow-[0_12px_30px_rgba(0,200,83,0.4)] font-bold">
          🚚 Free Home Delivery
        </span>
      </div>
    </section>
  );
}

function MiniCard({ icon, title, sub, delay }: { icon: string; title: string; sub: string; delay: string }) {
  return (
    <div className={`${delay} glass-dark rounded-3xl p-5 text-left`}>
      <div className="text-2xl">{icon}</div>
      <p className="mt-2 font-display font-bold text-white text-sm lg:text-base leading-tight">{title}</p>
      <p className="mt-1 text-xs text-white/70">{sub}</p>
    </div>
  );
}

/* ---------------- Marquee ---------------- */
function Marquee() {
  const items = [
    "✦ Free Home Delivery",
    "✦ 10–20% Off All Medicines",
    "✦ Indian & German Range",
    "✦ Open Till 11 PM",
    "✦ Call 9838722334",
  ];
  const row = (
    <div className="flex shrink-0 items-center gap-14 px-7 text-[13px] font-bold tracking-[0.15em] text-white uppercase">
      {items.map((t, i) => (
        <span key={i}>{t}</span>
      ))}
    </div>
  );
  return (
    <section aria-label="Announcements" className="bg-deep overflow-hidden py-5 mt-6">
      <div className="flex w-max ticker">
        {row}
        {row}
        {row}
      </div>
    </section>
  );
}

/* ---------------- Offers ---------------- */
function Offers() {
  const cards = [
    {
      icon: Truck,
      title: "Free Home Delivery",
      body: "Order on WhatsApp or call. We deliver anywhere in Lucknow — no delivery fee, no minimum order.",
      tone: "primary",
    },
    {
      icon: BadgePercent,
      title: "10–20% Off Everything",
      body: "Honest, everyday discount on every medicine and every brand — no loyalty cards, no tricks.",
      tone: "warm",
    },
    {
      icon: PackageCheck,
      title: "Indian & German Range",
      body: "Full stock of all major Indian and German homeopathic brands — always ready, always in stock.",
      tone: "pop",
    },
  ];
  return (
    <section id="offers" className="py-24 lg:py-32 bg-white">
      <div className="container-prose">
        <div className="max-w-3xl">
          <span className="eyebrow">Our Promise</span>
          <h2 className="mt-6 display-lg text-deep">
            Medicines at
            <br />
            your door.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-md">
            Three things we do better than anyone in Chinhat, every single day.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-3 gap-6 lg:gap-7">
          {cards.map(({ icon: Icon, title, body, tone }) => (
            <div key={title} className="card-elevated p-8 lg:p-10 flex flex-col group hover:-translate-y-1 transition-transform duration-300">
              <span
                className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${
                  tone === "primary"
                    ? "bg-primary/15 text-deep"
                    : tone === "warm"
                    ? "bg-warm/15 text-warm"
                    : "bg-pop/25 text-deep"
                }`}
              >
                <Icon className="h-6 w-6" strokeWidth={2} />
              </span>
              <h3 className="mt-8 font-display font-extrabold text-2xl lg:text-3xl text-deep leading-tight tracking-tight">
                {title}
              </h3>
              <p className="mt-4 text-[15px] text-muted-foreground leading-relaxed flex-1">{body}</p>
              <a
                href={wa(`Hello, I'd like to know about ${title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold text-deep group-hover:text-primary transition-colors"
              >
                Ask us on WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Store Photos ---------------- */
function StorePhotos() {
  return (
    <section id="store" className="py-24 lg:py-32 bg-secondary">
      <div className="container-prose">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="eyebrow">Real Store · Real Stock</span>
            <h2 className="mt-6 display-lg text-deep">
              Come see what
              <br />
              we've got.
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground text-[15px] leading-relaxed">
            Fully stocked shelves, Indian and German brands, ready when you need them. What you see is
            what we deliver.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-3 gap-5">
          <figure className="lg:col-span-2 lg:row-span-2 rounded-3xl overflow-hidden relative shadow-[0_20px_60px_rgba(0,61,26,0.15)] group">
            <img
              src={storeAsset.url}
              alt="Main shelves of Dev Homoeopathic Medical Store in Chinhat, Lucknow"
              className="w-full h-full min-h-[420px] lg:min-h-[640px] object-cover group-hover:scale-[1.03] transition-transform duration-700"
            />
            <figcaption className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] opacity-80 font-bold">01 · Store</p>
                <p className="font-display font-bold text-xl lg:text-2xl">Main pharmacy shelves</p>
              </div>
              <span className="pill bg-white/90 text-deep text-xs">Fully stocked</span>
            </figcaption>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" aria-hidden />
          </figure>
          <figure className="rounded-3xl overflow-hidden relative shadow-[0_20px_60px_rgba(0,61,26,0.12)] group">
            <img
              src={storeAsset.url}
              alt="German range section"
              className="w-full h-[260px] lg:h-[310px] object-cover group-hover:scale-[1.03] transition-transform duration-700"
            />
            <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
              <p className="font-display font-bold text-base">German range</p>
              <span className="pill bg-pop text-deep text-[10px] px-3 py-1">Imported</span>
            </figcaption>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" aria-hidden />
          </figure>
          <figure className="rounded-3xl overflow-hidden relative shadow-[0_20px_60px_rgba(0,61,26,0.12)] group">
            <img
              src={storeAsset.url}
              alt="Consultation counter"
              className="w-full h-[260px] lg:h-[310px] object-cover group-hover:scale-[1.03] transition-transform duration-700"
            />
            <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
              <p className="font-display font-bold text-base">Counter</p>
              <span className="pill bg-primary text-deep text-[10px] px-3 py-1">Consult</span>
            </figcaption>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" aria-hidden />
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-white">
      <div className="container-prose grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <div className="lg:col-span-5 relative">
          <span className="blob w-64 h-64 bg-primary opacity-15 -top-8 -left-8" aria-hidden />
          <div className="relative rounded-[28px] overflow-hidden shadow-[0_30px_80px_rgba(0,61,26,0.2)]">
            <img
              src={storeAsset.url}
              alt="Inside Dev Homoeopathic Medical Store, Chinhat, Lucknow"
              className="w-full h-[480px] lg:h-[600px] object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 lg:-right-6 glass rounded-2xl p-5 w-64 shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-warm/15 text-warm">
                <Star className="h-5 w-5 fill-warm stroke-warm" />
              </span>
              <div>
                <p className="text-xs font-semibold text-deep">Family trusted</p>
                <p className="text-[11px] text-muted-foreground">Since years in Chinhat</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <span className="eyebrow">About Us</span>
          <h2 className="mt-6 display-lg text-deep">
            Serving Lucknow
            <br />
            with <span className="text-primary">natural medicine.</span>
          </h2>
          <p className="mt-6 text-lg font-semibold text-deep">Surendra Singh · Proprietor</p>
          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-muted-foreground max-w-2xl">
            <p>
              Dev Homoeopathic Medical Store &amp; Clinic is a trusted, family-run pharmacy in Chinhat,
              Lucknow. We stock all ranges of Indian and German homeopathic medicines — so families never
              have to search in more than one place.
            </p>
            <p>
              Our shop is located in the <strong className="text-deep">basement</strong> of Ram Ashrey
              Square at Adarsh Nagar Chauraha, opposite Citycart. Community trust is what we've built
              over the years, one prescription at a time.
            </p>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 gap-4 max-w-lg">
            <div className="rounded-2xl bg-secondary p-5 border border-primary/15">
              <MoonStar className="h-5 w-5 text-deep" />
              <p className="mt-3 font-display font-extrabold text-deep">Open till 11 PM</p>
              <p className="text-xs text-muted-foreground mt-1">Every day of the week</p>
            </div>
            <div className="rounded-2xl bg-warm/10 p-5 border border-warm/25">
              <Heart className="h-5 w-5 text-warm" />
              <p className="mt-3 font-display font-extrabold text-deep">Consultation</p>
              <p className="text-xs text-muted-foreground mt-1">Available on request</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */
function Services() {
  const items = [
    {
      icon: Pill,
      title: "Homeopathic Medicines",
      body: "Indian & German — all brands, all potencies, always in stock.",
    },
    {
      icon: Truck,
      title: "Free Home Delivery",
      body: "Order on WhatsApp — we deliver across Lucknow at no cost.",
    },
    {
      icon: CalendarCheck,
      title: "Appointments",
      body: "Book on WhatsApp or call. Quick, easy, no queue.",
    },
    {
      icon: HelpCircle,
      title: "Availability Check",
      body: "Message us the medicine name — we reply in minutes.",
    },
  ];
  return (
    <section id="services" className="py-24 lg:py-32 bg-secondary">
      <div className="container-prose">
        <div className="max-w-3xl mx-auto text-center">
          <span className="eyebrow">What We Offer</span>
          <h2 className="mt-6 display-lg text-deep">Simple. Honest. Ready.</h2>
          <p className="mt-6 text-[15px] text-muted-foreground max-w-lg mx-auto">
            Four services, built around the medicines you need — no complications.
          </p>
        </div>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map(({ icon: Icon, title, body }, i) => (
            <div
              key={title}
              className={`card-elevated p-7 group hover:-translate-y-1 transition-transform ${
                i === 1 ? "bg-warm text-white" : ""
              }`}
              style={i === 1 ? { boxShadow: "0 24px 60px rgba(255,109,0,0.35)" } : {}}
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-2xl ${
                  i === 1 ? "bg-white/20 text-white" : "bg-primary/15 text-deep"
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <h3
                className={`mt-7 font-display font-extrabold text-xl leading-tight ${
                  i === 1 ? "text-white" : "text-deep"
                }`}
              >
                {title}
              </h3>
              <p className={`mt-3 text-sm leading-relaxed ${i === 1 ? "text-white/85" : "text-muted-foreground"}`}>
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Trust strip ---------------- */
function Trust() {
  const items = [
    { icon: ShieldCheck, label: "Licensed pharmacy" },
    { icon: Sparkles, label: "Genuine brands" },
    { icon: MoonStar, label: "Open till 11 PM" },
    { icon: Truck, label: "Free delivery" },
  ];
  return (
    <section className="py-16 bg-white">
      <div className="container-prose">
        <div className="rounded-3xl bg-deep text-white p-8 lg:p-12 relative overflow-hidden">
          <span className="blob w-72 h-72 bg-primary opacity-30 -top-20 -right-20" aria-hidden />
          <div className="relative grid md:grid-cols-4 gap-6 items-center">
            {items.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10">
                  <Icon className="h-5 w-5 text-[#00e676]" />
                </span>
                <p className="font-display font-bold text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-secondary">
      <div className="container-prose">
        <div className="max-w-3xl">
          <span className="eyebrow">Get In Touch</span>
          <h2 className="mt-6 display-lg text-deep">
            Call, message,
            <br />
            or drop by.
          </h2>
          <p className="mt-6 text-[15px] text-muted-foreground max-w-md">
            We're here every day till 11 PM. Reach us the way that's easiest for you.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-5 gap-6">
          {/* Contact card */}
          <div className="lg:col-span-2 card-elevated p-8 lg:p-10 flex flex-col gap-6">
            <div>
              <p className="font-display font-extrabold text-xl text-deep">Surendra Singh</p>
              <p className="text-sm text-muted-foreground">Proprietor</p>
            </div>

            <a href={`tel:${PHONE}`} className="group">
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground font-bold">Phone & WhatsApp</p>
              <p className="mt-1 font-display font-black text-3xl lg:text-4xl text-deep group-hover:text-primary transition-colors tracking-tight">
                {PHONE}
              </p>
            </a>

            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground font-bold">Address</p>
              <p className="mt-2 text-sm text-foreground/85 leading-relaxed">{ADDRESS}</p>
            </div>

            <div className="rounded-2xl bg-pop/25 border-l-4 border-pop p-4 text-sm text-deep">
              <strong>⚠️ Note:</strong> Our shop is in the <strong>Basement</strong> — look for the
              basement entrance.
            </div>

            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-secondary text-deep">
                <Clock className="h-4 w-4" />
              </span>
              <p className="font-display font-bold text-deep">Open daily till 11:00 PM</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${PHONE}`}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-warm text-white py-3.5 text-sm font-bold shadow-[0_10px_28px_rgba(255,109,0,0.35)]"
              >
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a
                href={WA_BASE}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--whatsapp)] text-white py-3.5 text-sm font-bold shadow-[0_10px_28px_rgba(37,211,102,0.35)]"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-3 rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,61,26,0.15)] min-h-[420px]">
            <iframe
              title="Dev Homoeopathic Medical Store location on Google Maps"
              src={MAPS_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[420px] border-0"
            />
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const name = (form.elements.namedItem("name") as HTMLInputElement).value;
            const phone = (form.elements.namedItem("phone") as HTMLInputElement).value;
            const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;
            const text = encodeURIComponent(`Hello, my name is ${name} (${phone}).\n${message}`);
            window.open(`${WA_BASE}?text=${text}`, "_blank");
          }}
          className="mt-8 card-elevated p-8 lg:p-10 grid gap-4"
        >
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h3 className="font-display font-extrabold text-2xl text-deep">Send us a message</h3>
            <span className="text-xs text-muted-foreground">Replies via WhatsApp</span>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              required
              name="name"
              placeholder="Your name"
              className="rounded-2xl border border-border bg-secondary/50 px-5 py-3.5 text-sm focus:outline-none focus:border-primary focus:bg-white transition-colors"
            />
            <input
              required
              name="phone"
              type="tel"
              placeholder="Phone number"
              className="rounded-2xl border border-border bg-secondary/50 px-5 py-3.5 text-sm focus:outline-none focus:border-primary focus:bg-white transition-colors"
            />
          </div>
          <textarea
            required
            name="message"
            rows={4}
            placeholder="How can we help?"
            className="rounded-2xl border border-border bg-secondary/50 px-5 py-3.5 text-sm focus:outline-none focus:border-primary focus:bg-white transition-colors resize-none"
          />
          <button
            type="submit"
            className="justify-self-start inline-flex items-center gap-2 rounded-full bg-primary text-deep px-8 py-4 text-sm font-bold hover:brightness-105 transition-all shadow-[0_12px_30px_rgba(0,200,83,0.35)]"
          >
            Send message <ArrowUpRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="bg-deep text-white pt-20 pb-10 relative overflow-hidden">
      <span className="blob w-96 h-96 bg-primary opacity-15 -top-32 -left-32" aria-hidden />
      <span className="blob w-72 h-72 bg-pop opacity-10 -bottom-24 right-0" aria-hidden />

      <div className="relative container-prose grid md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10">
              <Leaf className="h-5 w-5 text-primary" />
            </span>
            <span className="font-display font-extrabold text-lg">Dev Homoeopathic</span>
          </div>
          <p className="mt-5 text-sm text-white/70 leading-relaxed max-w-xs">
            Medical Store &amp; Clinic — serving Chinhat, Lucknow with Indian &amp; German homeopathic
            medicines.
          </p>
          <p className="mt-6 text-[10px] uppercase tracking-[0.25em] text-white/50 font-bold">Proprietor</p>
          <p className="mt-1 text-sm font-semibold">Surendra Singh</p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/50 font-bold">Visit Us</p>
          <p className="mt-4 text-sm leading-relaxed text-white/85">{ADDRESS}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-xs bg-pop/20 text-pop px-3 py-1.5 rounded-full font-bold">
            ⚠️ Located in the Basement
          </span>
          <p className="mt-5 text-sm flex items-center gap-2 text-white/85">
            <Clock className="h-4 w-4 text-primary" /> Open daily till 11:00 PM
          </p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/50 font-bold">Contact</p>
          <a href={`tel:${PHONE}`} className="mt-4 block font-display font-black text-3xl tracking-tight">
            {PHONE}
          </a>
          <div className="mt-5 flex flex-col gap-2 text-sm">
            <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 text-white/85 hover:text-primary transition-colors">
              <Phone className="h-4 w-4" /> Call us
            </a>
            <a
              href={WA_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/85 hover:text-primary transition-colors"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/85 hover:text-primary transition-colors"
            >
              <MapPin className="h-4 w-4" /> Get directions
            </a>
          </div>
        </div>
      </div>

      <div className="relative container-prose mt-14 pt-6 border-t border-white/10 text-xs text-white/50 flex flex-wrap justify-between gap-2">
        <p>© {new Date().getFullYear()} Dev Homoeopathic Medical Store &amp; Clinic. All rights reserved.</p>
        <p>Chinhat · Lucknow · Uttar Pradesh</p>
      </div>
    </footer>
  );
}
