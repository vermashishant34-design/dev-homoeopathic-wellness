import { createFileRoute } from "@tanstack/react-router";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Mail,
  ArrowUpRight,
  Star,
  Check,
  Stethoscope,
  HeartPulse,
  Baby,
  Flower2,
  ShieldCheck,
  Leaf,
  CalendarClock,
  Activity,
} from "lucide-react";
import heroImage from "@/assets/hero-clinic.jpg";
import aboutImage from "@/assets/about-remedies.jpg";
import { SiteNav } from "@/components/site/SiteNav";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { FAQ } from "@/components/site/FAQ";

const PHONE = "9838722334";
const WHATSAPP = "https://wa.me/919838722334?text=Hello%2C%20I%20would%20like%20to%20book%20a%20consultation.";
const ADDRESS =
  "Ram Ashrey Square, Matiyari, Opposite Citycart, Adarsh Nagar Chauraha, Chinhat, Lucknow, Uttar Pradesh 226028";
const MAPS_DIR = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  "Dev Homoeopathic Medical Store And Clinic, " + ADDRESS,
)}`;
const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(
  "Ram Ashrey Square Matiyari Chinhat Lucknow 226028",
)}&output=embed`;

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "Pharmacy", "LocalBusiness"],
  name: "Dev Homoeopathic Medical Store And Clinic",
  image: "https://devhomoeopathic.com/og.jpg",
  telephone: "+91-9838722334",
  email: "clinic@devhomoeopathic.com",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ram Ashrey Square, Matiyari, Opposite Citycart, Adarsh Nagar Chauraha",
    addressLocality: "Chinhat, Lucknow",
    addressRegion: "Uttar Pradesh",
    postalCode: "226028",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "23:00",
    },
  ],
  areaServed: "Lucknow",
  description:
    "Trusted homeopathic clinic and medical store in Chinhat, Lucknow offering genuine medicines, expert doctor consultation and personalised care.",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Dev Homoeopathic Medical Store And Clinic — Chinhat, Lucknow",
      },
      {
        name: "description",
        content:
          "Trusted homeopathic clinic and pharmacy in Chinhat, Lucknow. Genuine medicines, expert consultation and personalised care. Open daily 9 AM – 11 PM.",
      },
      {
        property: "og:title",
        content: "Dev Homoeopathic Medical Store And Clinic — Chinhat, Lucknow",
      },
      {
        property: "og:description",
        content:
          "Quality homeopathic medicines and trusted doctor consultation in Chinhat, Lucknow.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessJsonLd),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <WhyUs />
        <Services />
        <Quote />
        <Testimonials />
        <FAQSection />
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
    <section className="relative isolate overflow-hidden pt-28 lg:pt-36 pb-20 lg:pb-28">
      <div className="container-prose grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7 fade-up">
          <div className="flex items-center gap-3 mb-7">
            <span className="hairline-gold w-10" />
            <span className="eyebrow">Chinhat · Lucknow</span>
          </div>
          <h1 className="font-display text-[2.6rem] sm:text-5xl lg:text-[4.2rem] leading-[1.05] text-primary">
            Trusted Homeopathic Care
            <br />
            <span className="italic text-foreground">in Chinhat, Lucknow.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base lg:text-lg text-muted-foreground leading-relaxed">
            Quality homeopathic medicines, expert consultation and personalised
            care for every family — under one trusted roof, open daily from 9 AM
            to 11 PM.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Book Consultation
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 px-6 py-3.5 text-sm font-medium text-primary hover:bg-primary/5 transition-colors"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full text-sm text-foreground/70 hover:text-primary px-2 py-3.5"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
          </div>

          <dl className="mt-14 grid grid-cols-3 gap-6 max-w-lg fade-up-delay-2">
            <Stat k="Open" v="9 AM – 11 PM" />
            <Stat k="Years of trust" v="Local clinic" />
            <Stat k="Brands stocked" v="All major" />
          </dl>
        </div>

        <div className="lg:col-span-5 fade-up-delay-1">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-primary/5" aria-hidden />
            <img
              src={heroImage}
              alt="Homeopathic medicines on display at Dev Homoeopathic clinic in Chinhat, Lucknow"
              width={1600}
              height={1200}
              className="relative rounded-[1.75rem] w-full h-[460px] lg:h-[560px] object-cover shadow-[0_20px_60px_-30px_rgba(30,77,61,0.45)]"
            />
            <div className="absolute bottom-5 left-5 right-5 lg:left-auto lg:-bottom-6 lg:right-6 lg:w-64 rounded-2xl bg-background/95 backdrop-blur p-5 border border-border shadow-lg">
              <div className="flex items-center gap-2 text-primary">
                <Clock className="h-4 w-4" />
                <span className="text-xs uppercase tracking-[0.18em]">Open today</span>
              </div>
              <p className="mt-2 font-display text-xl text-foreground">
                9:00 AM – 11:00 PM
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Walk-in and appointments welcome.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        {k}
      </dt>
      <dd className="mt-1.5 font-display text-base text-foreground">{v}</dd>
    </div>
  );
}

/* ---------------- Trust strip ---------------- */
function TrustStrip() {
  const items = [
    { icon: ShieldCheck, label: "Genuine medicines" },
    { icon: Stethoscope, label: "Expert consultation" },
    { icon: Leaf, label: "Natural & gentle" },
    { icon: HeartPulse, label: "Patient-first care" },
  ];
  return (
    <section className="border-y border-border bg-secondary/60">
      <div className="container-prose py-6 grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-8">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3 text-sm text-foreground/80">
            <Icon className="h-4 w-4 text-gold" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
function About() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="container-prose grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <div className="lg:col-span-5 order-2 lg:order-1">
          <img
            src={aboutImage}
            alt="Close-up of homeopathic remedy bottles and pellets"
            width={1200}
            height={1400}
            loading="lazy"
            className="rounded-2xl w-full h-[480px] object-cover"
          />
        </div>
        <div className="lg:col-span-7 order-1 lg:order-2">
          <div className="flex items-center gap-3 mb-6">
            <span className="hairline-gold w-10" />
            <span className="eyebrow">About the clinic</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl text-primary leading-[1.1]">
            Quiet, careful homeopathy — close to home.
          </h2>
          <div className="mt-8 space-y-5 text-foreground/80 leading-relaxed text-[1.02rem] max-w-2xl">
            <p>
              Dev Homoeopathic Medical Store And Clinic has been serving patients
              in Chinhat, Lucknow by providing quality homeopathic medicines and
              trusted healthcare guidance.
            </p>
            <p>
              We focus on personalised treatment, genuine medicines, affordable
              pricing and patient-first care — treating each family member with
              the time and attention their case deserves.
            </p>
            <p>
              Our goal is to make homeopathic healthcare accessible and reliable
              for every family in our neighbourhood.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-4">
            {[
              "Personalised case-taking",
              "Maximum discount on medicines",
              "All major homeopathic brands",
              "Follow-up & long-term care",
            ].map((t) => (
              <div key={t} className="flex items-start gap-3">
                <Check className="h-5 w-5 mt-0.5 text-gold shrink-0" />
                <span className="text-sm text-foreground/85">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why Us ---------------- */
function WhyUs() {
  const items = [
    {
      icon: ShieldCheck,
      title: "Genuine Homeopathic Medicines",
      body: "Sourced directly from established manufacturers — every bottle is verified.",
    },
    {
      icon: Activity,
      title: "Maximum Discount Available",
      body: "Honest pricing on every prescription so long-term treatment stays affordable.",
    },
    {
      icon: Stethoscope,
      title: "Experienced Doctor Consultation",
      body: "Thoughtful case-taking and considered prescriptions, not rushed visits.",
    },
    {
      icon: HeartPulse,
      title: "Patient-Centered Treatment",
      body: "We listen first. Every plan is built around the person, not the symptom alone.",
    },
    {
      icon: Leaf,
      title: "Trusted Local Clinic",
      body: "A familiar face in the neighbourhood, here for families across Chinhat.",
    },
    {
      icon: MapPin,
      title: "Convenient Location in Chinhat",
      body: "Right at Adarsh Nagar Chauraha, opposite Citycart — easy to reach, easy to park.",
    },
  ];
  return (
    <section id="why" className="py-24 lg:py-32 bg-secondary/40 border-y border-border">
      <div className="container-prose">
        <div className="grid lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <span className="hairline-gold w-10" />
              <span className="eyebrow">Why families choose us</span>
            </div>
            <h2 className="font-display text-4xl lg:text-5xl text-primary leading-[1.1]">
              Care that earns its trust, visit after visit.
            </h2>
          </div>
          <p className="lg:col-span-6 lg:col-start-7 text-muted-foreground leading-relaxed self-end">
            We're not the loudest clinic in Lucknow — we're the one patients
            return to. Six small commitments shape every consultation and every
            prescription that leaves our counter.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border rounded-2xl overflow-hidden">
          {items.map(({ icon: Icon, title, body }) => (
            <div key={title} className="bg-background p-8 lg:p-10">
              <Icon className="h-6 w-6 text-gold" />
              <h3 className="mt-6 font-display text-xl text-foreground leading-snug">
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

/* ---------------- Services ---------------- */
function Services() {
  const services = [
    { icon: Stethoscope, name: "Homeopathic Consultation", note: "First visit & case study" },
    { icon: HeartPulse, name: "Chronic Disease Management", note: "Long-term care plans" },
    { icon: Leaf, name: "All Homeopathic Medicines", note: "Every major brand stocked" },
    { icon: Baby, name: "Child Healthcare", note: "Gentle care for little ones" },
    { icon: Flower2, name: "Women’s Health Support", note: "Hormonal & general wellness" },
    { icon: ShieldCheck, name: "General Wellness", note: "Everyday concerns" },
    { icon: Activity, name: "Lifestyle & Preventive Care", note: "Diet, sleep, stress" },
    { icon: CalendarClock, name: "Follow-up Consultations", note: "Track and adjust" },
  ];
  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="container-prose">
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-3 mb-6">
            <span className="hairline-gold w-10" />
            <span className="eyebrow">What we offer</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl text-primary leading-[1.1]">
            Services for every member of the family.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            From a child's first cough to long-term chronic care, our clinic
            offers complete homeopathic support — paired with a fully stocked
            pharmacy so you never leave empty-handed.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map(({ icon: Icon, name, note }) => (
            <div
              key={name}
              className="group rounded-xl border border-border bg-background p-6 hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Icon className="h-5 w-5 text-primary" />
              <h3 className="mt-5 font-display text-lg text-foreground leading-snug">
                {name}
              </h3>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Featured Quote ---------------- */
function Quote() {
  return (
    <section className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="container-prose text-center max-w-4xl">
        <div className="flex items-center justify-center gap-3 mb-8 opacity-80">
          <span className="hairline-gold w-10" />
          <span className="eyebrow text-primary-foreground/80">Our promise</span>
          <span className="hairline-gold w-10" />
        </div>
        <blockquote className="font-display text-3xl sm:text-4xl lg:text-[3rem] leading-[1.2] italic">
          “All Homoeopathic medicines are available with maximum discount and
          trusted doctor consultation.”
        </blockquote>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`tel:${PHONE}`}
            className="inline-flex items-center gap-2 rounded-full bg-gold text-gold-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Phone className="h-4 w-4" /> Call {PHONE}
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm hover:bg-primary-foreground/10 transition-colors"
          >
            <MessageCircle className="h-4 w-4" /> Message on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */
function Testimonials() {
  const reviews = [
    { quote: "Trusted pharmacy with good service.", name: "Tiger X Gaming" },
    { quote: "Homeopathic medicine all company available.", name: "Radha Kumari" },
  ];
  return (
    <section id="testimonials" className="py-24 lg:py-32">
      <div className="container-prose">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="hairline-gold w-10" />
              <span className="eyebrow">Patient stories</span>
            </div>
            <h2 className="font-display text-4xl lg:text-5xl text-primary leading-[1.1] max-w-2xl">
              Kind words from the people we care for.
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <figure
              key={i}
              className="rounded-2xl border border-border bg-background p-8 lg:p-10"
            >
              <div className="flex gap-1 text-gold mb-6">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="font-display text-xl lg:text-2xl text-foreground leading-snug">
                “{r.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-primary font-display">
                  {r.name[0]}
                </span>
                <span>— {r.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
function FAQSection() {
  return (
    <section id="faq" className="py-24 lg:py-32 bg-secondary/40 border-y border-border">
      <div className="container-prose grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3 mb-6">
            <span className="hairline-gold w-10" />
            <span className="eyebrow">Common questions</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl text-primary leading-[1.1]">
            Anything else you'd like to know?
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Can't find your answer? Call or WhatsApp us on{" "}
            <a href={`tel:${PHONE}`} className="text-primary underline-offset-4 hover:underline">
              {PHONE}
            </a>{" "}
            — we usually reply within minutes during clinic hours.
          </p>
        </div>
        <div className="lg:col-span-8">
          <FAQ />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="container-prose">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <span className="hairline-gold w-10" />
              <span className="eyebrow">Visit the clinic</span>
            </div>
            <h2 className="font-display text-4xl lg:text-5xl text-primary leading-[1.1]">
              Find us in Chinhat, Lucknow.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-md">
              Walk in any day of the week, or get in touch first — we're glad to
              answer questions, share availability and book a quiet time for your
              consultation.
            </p>

            <ul className="mt-10 space-y-6 text-sm">
              <ContactRow icon={MapPin} label="Address">
                {ADDRESS}
              </ContactRow>
              <ContactRow icon={Clock} label="Hours">
                Open daily · 9:00 AM – 11:00 PM
              </ContactRow>
              <ContactRow icon={Phone} label="Phone">
                <a href={`tel:${PHONE}`} className="hover:text-primary">
                  {PHONE}
                </a>
              </ContactRow>
              <ContactRow icon={MessageCircle} label="WhatsApp">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  {PHONE}
                </a>
              </ContactRow>
              <ContactRow icon={Mail} label="Email">
                <a
                  href="mailto:clinic@devhomoeopathic.com"
                  className="hover:text-primary break-all"
                >
                  clinic@devhomoeopathic.com
                </a>
              </ContactRow>
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={`tel:${PHONE}`}
                className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-medium hover:bg-primary/90"
              >
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary/25 px-5 py-3 text-sm text-primary hover:bg-primary/5"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <a
                href={MAPS_DIR}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary/25 px-5 py-3 text-sm text-primary hover:bg-primary/5"
              >
                <MapPin className="h-4 w-4" /> Get Directions
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-border h-[440px] lg:h-[560px] bg-secondary">
              <iframe
                title="Dev Homoeopathic Medical Store And Clinic location"
                src={MAPS_EMBED}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0 }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary text-primary">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          {label}
        </div>
        <div className="mt-1 text-foreground leading-relaxed">{children}</div>
      </div>
    </li>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="container-prose py-16 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gold text-gold-foreground font-display text-lg">
              D
            </span>
            <span className="font-display text-xl">Dev Homoeopathic</span>
          </div>
          <p className="mt-5 text-sm text-primary-foreground/75 max-w-sm leading-relaxed">
            Complete Homeopathic Care Under One Roof — a trusted clinic and
            pharmacy serving families across Chinhat and Lucknow.
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60 mb-4">
            Visit
          </div>
          <p className="text-sm text-primary-foreground/85 leading-relaxed">
            Ram Ashrey Square, Matiyari,<br />
            Opposite Citycart, Adarsh Nagar Chauraha,<br />
            Chinhat, Lucknow, UP 226028
          </p>
        </div>

        <div className="md:col-span-4">
          <div className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60 mb-4">
            Contact
          </div>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={`tel:${PHONE}`} className="hover:text-gold">Phone · {PHONE}</a>
            </li>
            <li>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                WhatsApp · {PHONE}
              </a>
            </li>
            <li>
              <a href="mailto:clinic@devhomoeopathic.com" className="hover:text-gold">
                clinic@devhomoeopathic.com
              </a>
            </li>
            <li className="text-primary-foreground/75">Open daily · 9 AM – 11 PM</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container-prose py-6 flex flex-wrap justify-between gap-3 text-xs text-primary-foreground/60">
          <span>© {new Date().getFullYear()} Dev Homoeopathic Medical Store And Clinic.</span>
          <span>Chinhat · Lucknow · Uttar Pradesh</span>
        </div>
      </div>
    </footer>
  );
}
