import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Do you provide homeopathic consultation?",
    a: "Yes. Our experienced doctor offers personalised consultations for chronic conditions, children's health, women's wellness and general care — both for first visits and ongoing follow-ups.",
  },
  {
    q: "Are all major homeopathic medicine brands available?",
    a: "We stock medicines from all major homeopathic companies and keep our inventory updated so patients find what they need in a single visit.",
  },
  {
    q: "What are your clinic timings?",
    a: "We are open every day from 9:00 AM to 11:00 PM, including weekends and most holidays.",
  },
  {
    q: "How can I contact the clinic?",
    a: "Call or WhatsApp us on 9838722334, or email clinic@devhomoeopathic.com. We respond promptly during clinic hours.",
  },
  {
    q: "Where is the clinic located?",
    a: "Ram Ashrey Square, Matiyari, opposite Citycart, Adarsh Nagar Chauraha, Chinhat, Lucknow — Uttar Pradesh 226028.",
  },
  {
    q: "Do you offer WhatsApp support?",
    a: "Yes. You can WhatsApp us for medicine enquiries, appointment booking and quick follow-up questions.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-border border-y border-border">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-6 py-6 text-left"
            >
              <span className="font-display text-lg md:text-xl text-foreground">
                {f.q}
              </span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-primary">
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            {isOpen && (
              <p className="pb-7 -mt-1 pr-14 text-muted-foreground leading-relaxed max-w-3xl">
                {f.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
