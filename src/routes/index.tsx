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
  Sparkles,
  MoonStar,
  PackageCheck,
  BadgePercent,
  Leaf,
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
          "Trusted homeopathic medical store in Lucknow (Chinhat). Indian & German all range medicines, free home delivery, 10–20% off. Call 9838722334.",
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
    <div id="top" className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main className="pb-20 lg:pb-0">
        <Hero />
        <Announcement />
        <WhyUs />
        <StorePhotos />
        <BannerCard />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

/* ---------------- Helpers ---------------- */
function ActionRow({
  icon: Icon,
  title,
  subtitle,
  waMsg,
}: {
  icon: typeof Phone;
  title: string;
  subtitle: string;
  waMsg: string;
}) {
  return (
    <div className="flex items-center gap-4 py-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-tint text-primary">
        <Icon className="h-5 w-5" />
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-display font-bold text-foreground leading-tight">{title}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
      </div>
      <div className="flex items-center gap-2">
        <a
          href={wa(waMsg)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title} on WhatsApp`}
          className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-[var(--whatsapp)] text-white hover:opacity-90"
        >
          <MessageCircle className="h-4 w-4" />
        </a>
        <a
          href={`tel:${PHONE}`}
          aria-label={`${title} by call`}
          className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-muted text-foreground/70 hover:bg-foreground/10"
        >
          <Phone className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section className="pt-28 lg:pt-36 pb-20 lg:pb-28">
      <div className="container-prose grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        <div className="lg:col-span-7 fade-up">
          <span className="eyebrow-pill">
            <Sparkles className="h-3.5 w-3.5" />
            Lucknow's Trusted Homeopathic Store
          </span>

          <h1 className="mt-6 font-display font-black text-[2.4rem] sm:text-5xl lg:text-[3.75rem] leading-[1.05] text-primary">
            Natural Healing.
            <br />
            Trusted Medicines.
            <br />
            <span className="text-fresh">Right At Your Door.</span>
          </h1>

          <p className="mt-6 text-base text-muted-foreground max-w-xl">
            Primarily a Homeopathic Medical Store — Consultation available on request.
          </p>
          <p className="mt-2 text-sm text-foreground/70 max-w-xl">
            Stocking all ranges of Indian and German Homeopathic Medicines.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold">
              <Truck className="h-4 w-4" /> Free Home Delivery
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-fresh text-primary-foreground px-4 py-2 text-sm font-semibold">
              <BadgePercent className="h-4 w-4" /> 10–20% Off All Medicines
            </span>
          </div>

          <div className="mt-8 card-soft p-2 sm:p-4 divide-y divide-border">
            <ActionRow
              icon={CalendarCheck}
              title="Book Appointment"
              subtitle="WhatsApp or Call 9838722334"
              waMsg="Hello, I would like to book an appointment."
            />
            <ActionRow
              icon={Truck}
              title="Free Home Delivery"
              subtitle="WhatsApp or Call 9838722334"
              waMsg="Hello, I would like to order medicines with home delivery."
            />
            <ActionRow
              icon={Pill}
              title="Medicine Availability Check"
              subtitle="WhatsApp or Call 9838722334"
              waMsg="Hello, please confirm availability of this medicine: "
            />
            <ActionRow
              icon={HelpCircle}
              title="Any Query"
              subtitle="WhatsApp or Call 9838722334"
              waMsg="Hello, I have a query."
            />
          </div>
        </div>

        <div className="lg:col-span-5 fade-up-d1 lg:sticky lg:top-28">
          <div className="relative">
            <div className="card-soft overflow-hidden">
              <img
                src={storeAsset.url}
                alt="Dev Homoeopathic Medical Store interior — fully stocked shelves of Indian and German homeopathic medicines in Chinhat, Lucknow"
                width={1400}
                height={1800}
                className="w-full h-[480px] lg:h-[620px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-5 lg:-left-6 w-[78%] sm:w-72 rounded-2xl bg-primary text-primary-foreground p-5 shadow-[0_18px_40px_rgba(27,77,30,0.35)]">
              <div className="flex items-center gap-2 text-primary-foreground/80 text-[10px] uppercase tracking-[0.2em] font-semibold">
                <Clock className="h-3.5 w-3.5" /> Open today
              </div>
              <p className="mt-2 font-display font-black text-2xl">{PHONE}</p>
              <p className="mt-1 text-xs text-primary-foreground/80">Open till 11 PM · Call or WhatsApp</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Announcement Ticker ---------------- */
function Announcement() {
  const items = [
    "✦ Free Home Delivery Across Lucknow",
    "✦ 10% to 20% Off on All Medicines",
    "✦ Indian & German All Range Available",
  ];
  const row = (
    <div className="flex shrink-0 items-center gap-12 px-6 text-sm font-semibold">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
  return (
    <section aria-label="Store announcements" className="bg-primary text-primary-foreground overflow-hidden">
      <div className="hidden md:flex container-prose justify-between items-center py-4 text-sm font-semibold">
        {items.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="md:hidden py-3.5">
        <div className="flex w-max ticker">
          {row}
          {row}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why Us ---------------- */
function WhyUs() {
  const items = [
    {
      icon: Truck,
      title: "Free Home Delivery",
      body: "Get your medicines delivered across Lucknow at no extra cost.",
    },
    {
      icon: BadgePercent,
      title: "Heavy Discount",
      body: "Genuine 10–20% off on every medicine, every single day.",
    },
    {
      icon: PackageCheck,
      title: "All Range Available",
      body: "Complete Indian and German homeopathic stock under one roof.",
    },
    {
      icon: MoonStar,
      title: "Open Till Late Night",
      body: "Walk in or call any day — we are open till 11 PM.",
    },
  ];
  return (
    <section id="why" className="py-20 lg:py-28 bg-tint">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display font-black text-3xl lg:text-5xl text-primary leading-tight">
            Why Customers Trust Us
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything you need from a homeopathic store — in one place.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 gap-6 lg:gap-8">
          {items.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="card-soft p-8 lg:p-10 relative overflow-hidden"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-primary" aria-hidden />
              <Icon className="h-8 w-8 text-primary" strokeWidth={1.6} />
              <h3 className="mt-6 font-display font-bold text-xl text-foreground">
                {title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {body}
              </p>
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
    <section id="store" className="py-20 lg:py-28">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow-pill">Real Store · Real Stock</span>
          <h2 className="mt-5 font-display font-black text-3xl lg:text-5xl text-primary leading-tight">
            Our Store — See It Yourself
          </h2>
          <p className="mt-4 text-muted-foreground">
            What you see is what we have — fully stocked, always ready.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-6">
          <PhotoCard src={storeAsset.url} caption="Main pharmacy shelves" tall />
          <div className="grid gap-6">
            <PhotoCard src={storeAsset.url} caption="German range section" />
            <PhotoCard src={storeAsset.url} caption="Consultation counter" />
          </div>
        </div>
        <div className="mt-6">
          <PhotoCard src={storeAsset.url} caption="Indian & German homeopathic medicines — fully stocked" wide />
        </div>

        <p className="mt-16 text-center max-w-3xl mx-auto font-display italic font-medium text-2xl lg:text-3xl text-primary leading-snug">
          “A real, fully stocked homeopathic store serving Lucknow — visit us or
          call us, we are always ready.”
        </p>
      </div>
    </section>
  );
}

function PhotoCard({
  src,
  caption,
  tall,
  wide,
}: {
  src: string;
  caption: string;
  tall?: boolean;
  wide?: boolean;
}) {
  return (
    <figure className="card-soft overflow-hidden relative">
      <img
        src={src}
        alt={caption}
        loading="lazy"
        className={`w-full object-cover ${
          tall ? "h-[480px] lg:h-[620px]" : wide ? "h-[280px] lg:h-[360px]" : "h-[230px] lg:h-[298px]"
        }`}
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent text-white text-sm font-medium px-5 py-4">
        {caption}
      </figcaption>
    </figure>
  );
}

/* ---------------- Banner Card ---------------- */
function BannerCard() {
  const mini = [
    { icon: CalendarCheck, label: "Appointment" },
    { icon: Truck, label: "Delivery" },
    { icon: BadgePercent, label: "Discount" },
    { icon: HelpCircle, label: "Query" },
  ];
  return (
    <section className="py-20 lg:py-28 bg-tint">
      <div className="container-prose">
        <div className="rounded-[24px] bg-cream border border-gold/40 overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
          <div className="bg-primary text-primary-foreground text-center text-xs sm:text-sm font-semibold tracking-wide py-3 px-4">
            ✦ Free Home Delivery · 10–20% Off · Indian & German Range
          </div>

          <div className="grid lg:grid-cols-5 gap-10 p-7 sm:p-10 lg:p-14 items-center">
            <div className="lg:col-span-3">
              <h3 className="font-display font-black text-2xl lg:text-4xl text-primary leading-tight">
                Dev Homoeopathic Medical Store & Clinic
              </h3>
              <p className="mt-3 text-sm text-foreground/70">
                Serving Chinhat, Lucknow with all ranges of Indian and German homeopathic medicines.
              </p>

              <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {mini.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="card-soft p-4 text-center"
                  >
                    <Icon className="h-5 w-5 text-primary mx-auto" />
                    <p className="mt-2 text-xs font-bold text-foreground">{label}</p>
                  </div>
                ))}
              </div>

              <p className="mt-7 flex items-start gap-2 text-sm text-foreground/75">
                <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                Basement · Ram Ashrey Square, Chinhat, Lucknow
              </p>
            </div>

            <div className="lg:col-span-2">
              <div className="rounded-[20px] bg-primary text-primary-foreground p-7 lg:p-9 text-center">
                <p className="text-[11px] uppercase tracking-[0.2em] text-primary-foreground/75 font-semibold">
                  Call or WhatsApp
                </p>
                <p className="mt-3 font-display font-black text-3xl lg:text-4xl tracking-tight">
                  {PHONE}
                </p>
                <p className="mt-2 text-xs text-primary-foreground/80">Open till 11 PM · Every day</p>
                <div className="mt-6 flex flex-col sm:flex-row gap-2 justify-center">
                  <a
                    href={`tel:${PHONE}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gold text-gold-foreground px-5 py-2.5 text-sm font-bold hover:opacity-90"
                  >
                    <Phone className="h-4 w-4" /> Call
                  </a>
                  <a
                    href={WA_BASE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--whatsapp)] text-white px-5 py-2.5 text-sm font-bold"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="container-prose grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <div className="card-soft overflow-hidden">
            <img
              src={storeAsset.url}
              alt="Inside Dev Homoeopathic Medical Store, Chinhat, Lucknow"
              loading="lazy"
              className="w-full h-[460px] lg:h-[560px] object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-7">
          <span className="eyebrow-pill">About Us</span>
          <h2 className="mt-5 font-display font-black text-3xl lg:text-5xl text-primary leading-tight">
            Serving Lucknow With Natural Medicine
          </h2>
          <p className="mt-3 font-display font-bold text-lg text-foreground">
            Surendra Singh · Proprietor
          </p>
          <div className="mt-6 space-y-4 text-foreground/80 leading-relaxed max-w-2xl">
            <p>
              Dev Homoeopathic Medical Store & Clinic is a trusted, family-run
              pharmacy in Chinhat, Lucknow. We stock all ranges of Indian and
              German homeopathic medicines — so families never have to search in
              more than one place.
            </p>
            <p>
              Our shop is located in the <strong>basement</strong> of Ram Ashrey
              Square at Adarsh Nagar Chauraha, opposite Citycart — easy to find,
              easy to reach. Community trust is what we have built over the years,
              one prescription at a time.
            </p>
          </div>

          <p className="mt-7 inline-block bg-tint text-primary font-semibold text-sm px-4 py-3 rounded-xl border-l-4 border-primary">
            Primarily a Medical Store — Consultation available on request.
          </p>

          <div className="mt-8 card-soft p-5 flex items-center gap-4 max-w-sm">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-primary/10 text-primary">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-semibold">
                Store hours
              </p>
              <p className="font-display font-bold text-foreground">Open daily till 11:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */
function Services() {
  const services = [
    {
      icon: Pill,
      title: "Homeopathic Medicines",
      body: "Indian & German — all brands, all potencies, always in stock.",
    },
    {
      icon: Truck,
      title: "Free Home Delivery",
      body: "Order on WhatsApp or call — we deliver across Lucknow at no cost.",
    },
    {
      icon: BadgePercent,
      title: "10–20% Discount",
      body: "Honest discount on every range, every prescription, every day.",
    },
  ];
  return (
    <section id="services" className="py-20 lg:py-28 bg-tint">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display font-black text-3xl lg:text-5xl text-primary leading-tight">
            What We Offer
          </h2>
          <p className="mt-4 text-muted-foreground">
            Simple, dependable services built around the medicines you need.
          </p>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map(({ icon: Icon, title, body }) => (
            <div key={title} className="card-soft p-8 lg:p-10">
              <Icon className="h-8 w-8 text-primary" strokeWidth={1.6} />
              <h3 className="mt-6 font-display font-bold text-xl text-foreground">{title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display font-black text-3xl lg:text-5xl text-primary leading-tight">
            Get In Touch
          </h2>
          <p className="mt-4 text-muted-foreground">
            Call us, message us, or visit the store — we'll be glad to help.
          </p>
        </div>

        <div className="mt-12 card-soft p-8 lg:p-12 max-w-3xl mx-auto">
          <p className="font-display font-bold text-foreground text-lg">Surendra Singh</p>
          <p className="text-sm text-muted-foreground">Proprietor · Dev Homoeopathic Medical Store & Clinic</p>

          <a
            href={`tel:${PHONE}`}
            className="mt-8 flex items-center gap-4 group"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-semibold">
                Phone & WhatsApp
              </p>
              <p className="font-display font-black text-2xl lg:text-3xl text-primary group-hover:text-fresh">
                {PHONE}
              </p>
            </div>
          </a>

          <div className="mt-7 flex items-start gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-tint text-primary shrink-0">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-semibold">
                Address
              </p>
              <p className="mt-1 text-foreground/85 leading-relaxed">{ADDRESS}</p>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-gold/15 border-l-4 border-gold p-4 text-sm text-foreground/85">
            <strong className="text-foreground">⚠️ Note:</strong> Our shop is located in the
            <strong> Basement</strong> — please look for the basement entrance.
          </div>

          <div className="mt-6 flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-tint text-primary">
              <Clock className="h-5 w-5" />
            </span>
            <p className="font-display font-bold text-foreground">Open daily till 11:00 PM</p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href={`tel:${PHONE}`}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground py-3.5 text-sm font-bold"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <a
              href={WA_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--whatsapp)] text-white py-3.5 text-sm font-bold"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 card-soft overflow-hidden max-w-5xl mx-auto">
          <iframe
            title="Dev Homoeopathic Medical Store location on Google Maps"
            src={MAPS_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-[360px] lg:h-[440px] border-0"
          />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const name = (form.elements.namedItem("name") as HTMLInputElement).value;
            const phone = (form.elements.namedItem("phone") as HTMLInputElement).value;
            const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;
            const text = encodeURIComponent(
              `Hello, my name is ${name} (${phone}).\n${message}`,
            );
            window.open(`${WA_BASE}?text=${text}`, "_blank");
          }}
          className="mt-12 card-soft p-8 lg:p-10 max-w-3xl mx-auto grid gap-4"
        >
          <h3 className="font-display font-bold text-xl text-foreground">Send us a message</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              required
              name="name"
              placeholder="Your name"
              className="rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-primary"
            />
            <input
              required
              name="phone"
              type="tel"
              placeholder="Phone number"
              className="rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <textarea
            required
            name="message"
            rows={4}
            placeholder="How can we help?"
            className="rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-primary resize-none"
          />
          <button
            type="submit"
            className="justify-self-start inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3 text-sm font-bold hover:bg-fresh transition-colors"
          >
            Submit <ArrowUpRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-10">
      <div className="container-prose grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-foreground/15">
              <Leaf className="h-5 w-5" />
            </span>
            <span className="font-display font-extrabold">Dev Homoeopathic</span>
          </div>
          <p className="mt-4 text-sm text-primary-foreground/80 leading-relaxed">
            Medical Store & Clinic — serving Chinhat, Lucknow with Indian & German homeopathic medicines.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-primary-foreground/60 font-semibold">
            Proprietor
          </p>
          <p className="text-sm">Surendra Singh</p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60 font-semibold">
            Visit Us
          </p>
          <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85">{ADDRESS}</p>
          <p className="mt-3 inline-flex items-center gap-2 text-xs bg-gold/20 text-gold px-3 py-1.5 rounded-full font-semibold">
            ⚠️ Located in the Basement
          </p>
          <p className="mt-4 text-sm flex items-center gap-2">
            <Clock className="h-4 w-4" /> Open daily till 11:00 PM
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60 font-semibold">
            Contact
          </p>
          <a href={`tel:${PHONE}`} className="mt-3 block font-display font-black text-2xl">
            {PHONE}
          </a>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 hover:text-gold">
              <Phone className="h-4 w-4" /> Call us
            </a>
            <a
              href={WA_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-gold"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="container-prose mt-12 pt-6 border-t border-primary-foreground/15 text-xs text-primary-foreground/60 flex flex-wrap justify-between gap-2">
        <p>© {new Date().getFullYear()} Dev Homoeopathic Medical Store & Clinic. All rights reserved.</p>
        <p>Chinhat · Lucknow · Uttar Pradesh</p>
      </div>
    </footer>
  );
}
