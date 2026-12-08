import React, { useState, useEffect } from "react";

interface Destination {
  id: string;
  num: string;
  name: string;
  country: string;
  tagline: string;
  tags: string;
  price: string;
  days: string;
  image: string;
  alt: string;
}

const DESTINATIONS: Destination[] = [
  {
    id: "doha",
    num: "01",
    name: "Doha",
    country: "Qatar",
    tagline: "A skyline, a souq and the desert in one long weekend.",
    tags: "City · Desert · Stopover",
    price: "From $980",
    days: "4 days",
    image:
      "https://images.unsplash.com/photo-1559628233-100c798642d4?auto=format&fit=crop&w=1000&q=80",
    alt: "Doha skyline and Corniche waterfront at midday",
  },
  {
    id: "nairobi",
    num: "02",
    name: "Nairobi",
    country: "Kenya",
    tagline: "Game drive at dawn, city lunch, Rift Valley by night.",
    tags: "Safari · City · Culture",
    price: "From $1,450",
    days: "5 days",
    image:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1000&q=80",
    alt: "Acacia trees and wildlife on the savannah near Nairobi at sunset",
  },
  {
    id: "zanzibar",
    num: "03",
    name: "Zanzibar",
    country: "Tanzania",
    tagline: "Stone Town, spice farms and four slow days on the coast.",
    tags: "Beach · Island · Food",
    price: "From $1,120",
    days: "6 days",
    image:
      "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1000&q=80",
    alt: "Traditional wooden dhow sailing over turquoise water in Zanzibar",
  },
];

const SERVICES = [
  {
    num: "01",
    title: "Visa processing",
    description:
      "Qatar, Kenya and Tanzania — assessed against your passport before you pay for anything. We prepare the file, book the appointment, submit and chase the outcome.",
    includes: [
      "Eligibility check",
      "Document checklist",
      "Submission & follow-up",
      "Arrival support",
    ],
  },
  {
    num: "02",
    title: "Hotel booking",
    description:
      "Stays we have slept in or inspected, in the neighbourhood that suits the trip: West Bay for meetings, Stone Town for a night, the north-east coast for the beach days.",
    includes: [
      "Hand-picked properties",
      "Neighbourhood matching",
      "Requests handled direct",
      "One confirmation, one invoice",
    ],
  },
  {
    num: "03",
    title: "Tours & activities",
    description:
      "Desert dunes, game drives, spice farms and dhow sunsets, with operators we have used ourselves. Private where it matters, small-group where it is better.",
    includes: [
      "Licensed local guides",
      "Airport & city transfers",
      "Private or small-group",
      "Weather-proof alternatives",
    ],
  },
];

const STEPS = [
  {
    num: "01",
    title: "Tell us the plan",
    body: "Send the form below or book a 20-minute call. Dates, budget, travellers, and anything you have already booked.",
  },
  {
    num: "02",
    title: "We build the file",
    body: "Visa eligibility, hotels and a day-by-day itinerary arrive as one document with one price. You approve it before we confirm anything.",
  },
  {
    num: "03",
    title: "You travel",
    body: "Documents are delivered before you fly, and a local partner meets you in each city. One WhatsApp number for the whole trip.",
  },
];

const JOURNEYS = [
  {
    num: "01",
    name: "Doha Essentials",
    destination: "Doha",
    detail: "Skyline, Souq Waqif and a night under canvas in the dunes.",
    duration: "4 days · 3 nights",
    price: "from $980",
  },
  {
    num: "02",
    name: "Nairobi Safari Weekend",
    destination: "Nairobi",
    detail: "Two game drives, the Giraffe Centre and dinner in Karen.",
    duration: "5 days · 4 nights",
    price: "from $1,450",
  },
  {
    num: "03",
    name: "Zanzibar, Slowly",
    destination: "Zanzibar",
    detail: "Stone Town, a spice farm and four nights on the north-east coast.",
    duration: "6 days · 5 nights",
    price: "from $1,120",
  },
];

const SERVICE_OPTIONS = [
  "Visa processing",
  "Hotel booking",
  "Tours & activities",
];

const FORM_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_ENDPOINT || "https://formspree.io/f/xrpkbnzw";

function SectionLabel({ num, children }: { num: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#665f52]">
      <span className="text-[#a9502b]">({num})</span>
      <span className="h-px w-8 bg-[#d9d2c3]" />
      <span>{children}</span>
    </div>
  );
}

export default function VizuriTravelsApp() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [form, setForm] = useState({
    destination: "",
    travellers: "2",
    arrival: "",
    departure: "",
    services: ["Visa processing", "Hotel booking", "Tours & activities"],
    name: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSelectDestination = (dest: string) => {
    setForm((prev) => ({ ...prev, destination: dest }));
    setSubmittedRef(null);
    setErrorMsg(null);
    const el = document.getElementById("enquiry");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const toggleService = (service: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };
const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    const reference = `VT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    const payload = {
      reference,
      destination: form.destination,
      travellers: form.travellers,
      arrival: form.arrival || "Flexible",
      departure: form.departure || "Flexible",
      services: form.services.join(", ") || "None selected",
      name: form.name,
      email: form.email,
      _replyto: form.email,
      phone: form.phone || "Not provided",
      notes: form.notes || "None",
    };

    try {
      // 1. Send booking enquiry to your Formspree inbox
      const formspreeRes = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!formspreeRes.ok) {
        throw new Error("Formspree delivery failed");
      }

      // 2. Trigger automatic confirmation email to the customer via Netlify Function + Resend
      const customerEmailRes = await fetch("/.netlify/functions/send-customer-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!customerEmailRes.ok) {
        throw new Error("Customer confirmation email failed");
      }

      setSubmittedRef(reference);
    } catch {
      setErrorMsg(
        "Could not send your enquiry right now. Please email hello@vizuritravels.com or try again."
      );
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="min-h-screen bg-[#f5f1e8] text-[#171511] selection:bg-[#a9502b] selection:text-[#f5f1e8]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..500;1,9..144,300..500&family=Inter:wght@400;500&display=swap');
        html { scroll-behavior: smooth; scroll-padding-top: 84px; }
        .font-serif-editorial { font-family: 'Fraunces', Georgia, serif; }
        .font-sans-clean { font-family: 'Inter', system-ui, sans-serif; }
      `}</style>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 font-sans-clean ${
          scrolled
            ? "bg-[#f5f1e8]/95 backdrop-blur-md border-b border-[#d9d2c3]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-6">
          <a href="#top" className="flex items-baseline gap-2" aria-label="Vizuri Travels home">
            <span className="font-serif-editorial text-[24px] leading-none tracking-[-0.02em]">
              Vizuri
            </span>
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#665f52]">
              Travels
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            <a
              href="#destinations"
              className="text-[12px] uppercase tracking-[0.16em] text-[#171511]/75 transition-colors hover:text-[#171511]"
            >
              Destinations
            </a>
            <a
              href="#services"
              className="text-[12px] uppercase tracking-[0.16em] text-[#171511]/75 transition-colors hover:text-[#171511]"
            >
              Services
            </a>
            <a
              href="#journeys"
              className="text-[12px] uppercase tracking-[0.16em] text-[#171511]/75 transition-colors hover:text-[#171511]"
            >
              Journeys
            </a>
            <a
              href="#enquiry"
              className="text-[12px] uppercase tracking-[0.16em] text-[#171511]/75 transition-colors hover:text-[#171511]"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#enquiry"
              className="hidden bg-[#171511] px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#f5f1e8] transition-colors hover:bg-[#a9502b] md:inline-block"
            >
              Plan a trip
            </a>
            <button
              onClick={() => setMenuOpen(true)}
              className="flex flex-col gap-1.5 p-2 md:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <span className="block h-px w-6 bg-[#171511]" />
              <span className="block h-px w-6 bg-[#171511]" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-label="Mobile menu"
          className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#f5f1e8] p-6 font-sans-clean md:hidden"
        >
          <div className="flex h-[48px] items-center justify-between">
            <span className="font-serif-editorial text-[24px] leading-none">Vizuri</span>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-[11px] uppercase tracking-[0.2em] text-[#665f52] hover:text-[#171511]"
            >
              Close
            </button>
          </div>
          <nav className="flex flex-col gap-2">
            {[
              { href: "#destinations", label: "Destinations" },
              { href: "#services", label: "Services" },
              { href: "#journeys", label: "Journeys" },
              { href: "#enquiry", label: "Contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#d9d2c3] py-4 font-serif-editorial text-[34px] leading-tight"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#enquiry"
            onClick={() => setMenuOpen(false)}
            className="w-full bg-[#171511] py-4 text-center text-[12px] uppercase tracking-[0.18em] text-[#f5f1e8]"
          >
            Plan a trip
          </a>
        </div>
      )}

      <main id="main" className="font-sans-clean">
        <section id="top" className="pt-[128px] md:pt-[156px]">
          <div className="mx-auto max-w-[1320px] px-6">
            <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.22em] text-[#665f52]">
              <span className="h-px w-10 bg-[#a9502b]" />
              <span>Travel, arranged — Lagos · Doha · Nairobi · Zanzibar</span>
            </div>

            <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
              <h1 className="font-serif-editorial text-[clamp(2.4rem,6.8vw,6.4rem)] font-normal leading-[0.95] tracking-[-0.03em] lg:col-span-8">
                The trip is yours.
                <span className="mt-1 block">
                  The <em className="italic text-[#a9502b]">admin</em> is ours.
                </span>
              </h1>

              <div className="lg:col-span-4 lg:pb-2">
                <p className="max-w-[38ch] text-[15px] leading-[1.75] text-[#665f52]">
                  Vizuri Travels handles the visa, the hotel and the itinerary for journeys to
                  Doha, Nairobi and Zanzibar. You choose the dates; we make the rest add up.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#enquiry"
                    className="bg-[#171511] px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[#f5f1e8] transition-colors hover:bg-[#a9502b]"
                  >
                    Plan a trip
                  </a>
                  <a
                    href="#destinations"
                    className="border border-[#171511]/30 px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-[#171511] transition-colors hover:border-[#171511]"
                  >
                    See where we go
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 md:mt-20">
            <div className="relative h-[56vh] min-h-[380px] max-h-[720px] w-full overflow-hidden bg-[#efe9dc]">
              <img
                src="https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=1800&q=85"
                alt="Traditional wooden boat resting along the shore in Nungwi, Zanzibar"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171511]/45 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 mx-auto flex max-w-[1320px] items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#f5f1e8]/90">
                <span>Nungwi, Zanzibar — low tide</span>
                <span className="hidden sm:inline">05° 43′ S · 39° 18′ E</span>
              </div>
            </div>

            <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 border-b border-[#d9d2c3] px-6 py-4 text-[11px] uppercase tracking-[0.18em] text-[#665f52]">
              <span>01 — Visa processing</span>
              <span className="hidden h-px w-8 bg-[#d9d2c3] sm:inline-block" />
              <span>02 — Hotel booking</span>
              <span className="hidden h-px w-8 bg-[#d9d2c3] sm:inline-block" />
              <span>03 — Tours & activities</span>
            </div>
          </div>
        </section>

        <section className="border-b border-[#d9d2c3] py-24 md:py-32">
          <div className="mx-auto grid max-w-[1320px] gap-12 px-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectionLabel num="01">Why Vizuri</SectionLabel>
            </div>
            <div className="lg:col-span-9">
              <p className="font-serif-editorial text-[clamp(1.6rem,3.1vw,2.75rem)] font-normal leading-[1.24] tracking-[-0.015em]">
                Vizuri is Swahili for good. We took the name because it is the word we want used
                when you describe the trip — and the standard we hold the paperwork to.
              </p>

              <div className="mt-10 grid gap-8 text-[15px] leading-[1.8] text-[#665f52] md:grid-cols-2">
                <p>
                  Most agencies sell a package and hand over a folder of vouchers. We work the
                  other way round: one person owns your file from first enquiry to boarding pass,
                  and a partner meets you in each city.
                </p>
                <p>
                  The team is small and based in Lagos. That is deliberate — the person answering
                  your email is the person who built your itinerary, and who will still be
                  reachable if your flight shifts.
                </p>
              </div>

              <div className="mt-14 grid gap-px border-t border-[#d9d2c3] bg-[#d9d2c3] sm:grid-cols-3">
                {[
                  { stat: "03", label: "Destinations, each with a local partner" },
                  { stat: "01", label: "Person accountable for your entire file" },
                  { stat: "00", label: "Forms left for you to chase alone" },
                ].map((item) => (
                  <div
                    key={item.stat}
                    className="bg-[#f5f1e8] py-6 pr-6 sm:pl-8 sm:first:pl-0"
                  >
                    <div className="font-serif-editorial text-[36px] leading-none text-[#a9502b]">
                      {item.stat}
                    </div>
                    <p className="mt-3 text-[13px] leading-[1.6] text-[#665f52]">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="destinations" className="border-b border-[#d9d2c3] py-24 md:py-32">
          <div className="mx-auto max-w-[1320px] px-6">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <SectionLabel num="02">Destinations</SectionLabel>
              </div>
              <div className="lg:col-span-6">
                <h2 className="font-serif-editorial text-[clamp(2.1rem,4.4vw,3.8rem)] font-normal leading-[1.04] tracking-[-0.02em]">
                  Three places, arranged properly.
                </h2>
              </div>
              <p className="text-[14px] leading-[1.7] text-[#665f52] lg:col-span-3">
                We only sell places we know firsthand. Click any city to pre-fill your trip
                enquiry.
              </p>
            </div>

            <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
              {DESTINATIONS.map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => handleSelectDestination(dest.name)}
                  className="group block text-left"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#efe9dc]">
                    <img
                      src={dest.image}
                      alt={dest.alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between border-t border-[#d9d2c3] pt-4 text-[11px] uppercase tracking-[0.2em] text-[#665f52]">
                    <span>{dest.num}</span>
                    <span>{dest.country}</span>
                  </div>
                  <h3 className="mt-3 font-serif-editorial text-[32px] font-normal leading-none">
                    {dest.name}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#665f52]">{dest.tagline}</p>
                  <div className="mt-5 flex items-center justify-between text-[12px]">
                    <span className="text-[#665f52]">{dest.tags}</span>
                    <span className="border-b border-[#171511] pb-0.5 transition-colors group-hover:border-[#a9502b] group-hover:text-[#a9502b]">
                      {dest.price} · {dest.days}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="border-b border-[#d9d2c3] bg-[#efe9dc] py-24 md:py-32">
          <div className="mx-auto max-w-[1320px] px-6">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <SectionLabel num="03">What we handle</SectionLabel>
              </div>
              <div className="lg:col-span-9">
                <h2 className="font-serif-editorial text-[clamp(2.1rem,4.4vw,3.8rem)] font-normal leading-[1.04] tracking-[-0.02em]">
                  Everything between the booking and the boarding gate.
                </h2>
              </div>
            </div>

            <div className="mt-16 grid gap-10 border-t border-[#171511]/15 pt-10 lg:grid-cols-3 lg:gap-0">
              {SERVICES.map((service, idx) => (
                <div
                  key={service.num}
                  className={`flex flex-col justify-between ${
                    idx > 0
                      ? "border-t border-[#171511]/15 pt-10 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
                      : ""
                  } ${idx < 2 ? "lg:pr-8" : ""}`}
                >
                  <div>
                    <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#a9502b]">
                      <span>{service.num}</span>
                      <span className="h-px flex-1 bg-[#171511]/15" />
                    </div>
                    <h3 className="mt-6 font-serif-editorial text-[28px] font-normal leading-tight">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-[14px] leading-[1.75] text-[#665f52]">
                      {service.description}
                    </p>
                  </div>

                  <ul className="mt-8 space-y-2.5 border-t border-[#171511]/10 pt-5 text-[13px]">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="h-px w-3 bg-[#a9502b]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-14 border-t border-[#171511]/15 pt-6">
              <p className="max-w-[64ch] text-[13px] leading-[1.7] text-[#665f52]">
                Flights are booked directly with the airline so you retain full ticket control —
                we advise you on the best route, fare class and connection window to match your
                itinerary.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#171511] py-24 text-[#f5f1e8] md:py-32">
          <div className="mx-auto grid max-w-[1320px] gap-12 px-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#f5f1e8]/60">
                <span className="text-[#d9946f]">(04)</span>
                <span className="h-px w-8 bg-[#f5f1e8]/20" />
                <span>How it works</span>
              </div>
            </div>

            <div className="lg:col-span-9">
              <h2 className="font-serif-editorial text-[clamp(2.1rem,4.4vw,3.8rem)] font-normal leading-[1.04] tracking-[-0.02em]">
                One conversation, one file, one person.
              </h2>

              <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
                {STEPS.map((step) => (
                  <div key={step.num} className="border-t border-[#f5f1e8]/20 pt-6">
                    <div className="font-serif-editorial text-[34px] leading-none text-[#d9946f]">
                      {step.num}
                    </div>
                    <h3 className="mt-5 font-serif-editorial text-[22px] font-normal">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.75] text-[#f5f1e8]/65">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="journeys" className="border-b border-[#d9d2c3] py-24 md:py-32">
          <div className="mx-auto max-w-[1320px] px-6">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <SectionLabel num="05">Signature trips</SectionLabel>
              </div>
              <div className="lg:col-span-6">
                <h2 className="font-serif-editorial text-[clamp(2.1rem,4.4vw,3.8rem)] font-normal leading-[1.04] tracking-[-0.02em]">
                  Three itineraries we never get tired of building.
                </h2>
              </div>
              <p className="text-[14px] leading-[1.7] text-[#665f52] lg:col-span-3">
                Start with one of these templates, or tell us your dates and build from scratch.
              </p>
            </div>

            <div className="mt-14 border-b border-[#d9d2c3]">
              {JOURNEYS.map((j) => (
                <button
                  key={j.num}
                  type="button"
                  onClick={() => handleSelectDestination(j.destination)}
                  className="group grid w-full items-baseline gap-4 border-t border-[#d9d2c3] px-2 py-7 text-left transition-colors hover:bg-[#efe9dc]/70 md:grid-cols-12"
                >
                  <div className="flex items-baseline gap-4 md:col-span-4">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#a9502b]">
                      {j.num}
                    </span>
                    <span className="font-serif-editorial text-[24px] font-normal">{j.name}</span>
                  </div>
                  <p className="text-[14px] text-[#665f52] md:col-span-4">{j.detail}</p>
                  <span className="text-[13px] text-[#665f52] md:col-span-2">{j.duration}</span>
                  <div className="flex items-center justify-between gap-4 whitespace-nowrap text-[14px] md:col-span-2 md:justify-end">
                    <span>{j.price}</span>
                    <span className="text-[#a9502b] transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <p className="mt-6 text-[12px] text-[#665f52]">
              Prices are per person, based on two sharing, excluding international flights. Every
              itinerary is adjustable.
            </p>
          </div>
        </section>

        <section className="border-b border-[#d9d2c3] bg-[#efe9dc] py-24">
          <div className="mx-auto max-w-[880px] px-6 text-center">
            <div className="font-serif-editorial text-[48px] leading-none text-[#a9502b]">“</div>
            <blockquote className="mt-2 font-serif-editorial text-[clamp(1.5rem,3vw,2.45rem)] font-normal leading-[1.32] tracking-[-0.01em]">
              I sent Vizuri a budget and a free weekend. Ten days later I had a visa appointment,
              a hotel in West Bay and a driver waiting at Hamad International.
            </blockquote>
            <div className="mt-8 text-[11px] uppercase tracking-[0.22em] text-[#665f52]">
              Amara O., Lagos · Doha, March 2025
            </div>
          </div>
        </section>

        <section id="enquiry" className="border-b border-[#d9d2c3] py-24 md:py-32">
          <div className="mx-auto grid max-w-[1320px] gap-16 px-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionLabel num="06">Plan a trip</SectionLabel>
              <h2 className="mt-8 font-serif-editorial text-[clamp(2.1rem,4.4vw,3.8rem)] font-normal leading-[1.04] tracking-[-0.02em]">
                Tell us where you’re headed.
              </h2>
              <p className="mt-6 max-w-[38ch] text-[15px] leading-[1.8] text-[#665f52]">
                Fill in what you know — even if it is only the month. We reply within one working
                day with questions, options and a rough price.
              </p>

              <dl className="mt-10 space-y-5 border-t border-[#d9d2c3] pt-8 text-[13px]">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-[#665f52]">Email</dt>
                  <dd className="mt-1">
                    <a
                      href="mailto:hello@vizuritravels.com"
                      className="border-b border-[#171511]/40 pb-0.5 hover:border-[#171511]"
                    >
                      hello@vizuritravels.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-[#665f52]">
                    WhatsApp
                  </dt>
                  <dd className="mt-1">+234 803 000 0000</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-[#665f52]">Studio</dt>
                  <dd className="mt-1">14B Akin Olugbade Street, Victoria Island, Lagos</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-[#665f52]">Hours</dt>
                  <dd className="mt-1">Mon–Fri, 09:00–17:00 WAT</dd>
                </div>
              </dl>

              <div className="mt-10 border-t border-[#d9d2c3] pt-6">
                <p className="max-w-[36ch] text-[13px] leading-[1.7] text-[#665f52]">
                  Already holding a quote from elsewhere? Send it over — we will tell you honestly
                  whether we can improve on it.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-[#d9d2c3] bg-[#f5f1e8] p-6 md:p-10">
                {submittedRef ? (
                  <div className="flex min-h-[420px] flex-col items-start justify-center">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#a9502b]">
                      Reference · {submittedRef}
                    </span>
                    <h3 className="mt-4 font-serif-editorial text-[34px] font-normal leading-tight">
                      Thank you — your enquiry is with us.
                    </h3>
                    <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.75] text-[#665f52]">
                      We have sent your request for{" "}
                      <strong className="font-medium text-[#171511]">
                        {form.destination || "your trip"}
                      </strong>{" "}
                      to our desk and dispatched a confirmation note to{" "}
                      <strong className="font-medium text-[#171511]">{form.email}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="mt-8 border-b border-[#171511] pb-1 text-[12px] uppercase tracking-[0.18em] hover:border-[#a9502b] hover:text-[#a9502b]"
                    >
                      Send another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid gap-8 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="destination"
                          className="block text-[11px] uppercase tracking-[0.2em] text-[#665f52]"
                        >
                          Destination
                        </label>
                        <select
                          id="destination"
                          required
                          value={form.destination}
                          onChange={(e) => setForm({ ...form, destination: e.target.value })}
                          className="mt-2 w-full border-b border-[#d9d2c3] bg-transparent py-3 text-[15px] outline-none transition-colors focus:border-[#171511]"
                        >
                          <option value="" disabled>
                            Choose a destination
                          </option>
                          <option value="Doha">Doha, Qatar</option>
                          <option value="Nairobi">Nairobi, Kenya</option>
                          <option value="Zanzibar">Zanzibar, Tanzania</option>
                          <option value="Multiple destinations">Multiple destinations</option>
                          <option value="Not sure yet">Not sure yet</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="travellers"
                          className="block text-[11px] uppercase tracking-[0.2em] text-[#665f52]"
                        >
                          Travellers
                        </label>
                        <select
                          id="travellers"
                          value={form.travellers}
                          onChange={(e) => setForm({ ...form, travellers: e.target.value })}
                          className="mt-2 w-full border-b border-[#d9d2c3] bg-transparent py-3 text-[15px] outline-none transition-colors focus:border-[#171511]"
                        >
                          <option value="1">1 traveller</option>
                          <option value="2">2 travellers</option>
                          <option value="3">3 travellers</option>
                          <option value="4">4 travellers</option>
                          <option value="5">5 travellers</option>
                          <option value="6+">6+ travellers</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-8 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="arrival"
                          className="block text-[11px] uppercase tracking-[0.2em] text-[#665f52]"
                        >
                          Arrival{" "}
                          <span className="normal-case tracking-normal text-[#665f52]/80">
                            (approx.)
                          </span>
                        </label>
                        <input
                          id="arrival"
                          type="date"
                          value={form.arrival}
                          onChange={(e) => setForm({ ...form, arrival: e.target.value })}
                          className="mt-2 w-full border-b border-[#d9d2c3] bg-transparent py-3 text-[15px] outline-none transition-colors focus:border-[#171511]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="departure"
                          className="block text-[11px] uppercase tracking-[0.2em] text-[#665f52]"
                        >
                          Return{" "}
                          <span className="normal-case tracking-normal text-[#665f52]/80">
                            (approx.)
                          </span>
                        </label>
                        <input
                          id="departure"
                          type="date"
                          value={form.departure}
                          onChange={(e) => setForm({ ...form, departure: e.target.value })}
                          className="mt-2 w-full border-b border-[#d9d2c3] bg-transparent py-3 text-[15px] outline-none transition-colors focus:border-[#171511]"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.2em] text-[#665f52]">
                        What do you need arranged?
                      </span>
                      <div className="mt-3 grid gap-3 sm:grid-cols-3">
                        {SERVICE_OPTIONS.map((service) => {
                          const checked = form.services.includes(service);
                          return (
                            <label
                              key={service}
                              className={`flex cursor-pointer items-center justify-between gap-3 border px-4 py-3 text-[13px] transition-colors ${
                                checked
                                  ? "border-[#171511] bg-[#171511] text-[#f5f1e8]"
                                  : "border-[#d9d2c3] hover:border-[#171511]/40"
                              }`}
                            >
                              <span>{service}</span>
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleService(service)}
                                className="sr-only"
                              />
                              <span
                                className={`h-2 w-2 rounded-full ${
                                  checked ? "bg-[#a9502b]" : "bg-[#d9d2c3]"
                                }`}
                              />
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-8 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-[11px] uppercase tracking-[0.2em] text-[#665f52]"
                        >
                          Full name
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          placeholder="Amara Okafor"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="mt-2 w-full border-b border-[#d9d2c3] bg-transparent py-3 text-[15px] outline-none transition-colors placeholder:text-[#665f52]/50 focus:border-[#171511]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-[11px] uppercase tracking-[0.2em] text-[#665f52]"
                        >
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          placeholder="amara@example.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="mt-2 w-full border-b border-[#d9d2c3] bg-transparent py-3 text-[15px] outline-none transition-colors placeholder:text-[#665f52]/50 focus:border-[#171511]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[11px] uppercase tracking-[0.2em] text-[#665f52]"
                      >
                        Phone / WhatsApp{" "}
                        <span className="normal-case tracking-normal text-[#665f52]/80">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+234 800 000 0000"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="mt-2 w-full border-b border-[#d9d2c3] bg-transparent py-3 text-[15px] outline-none transition-colors placeholder:text-[#665f52]/50 focus:border-[#171511]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="notes"
                        className="block text-[11px] uppercase tracking-[0.2em] text-[#665f52]"
                      >
                        Notes{" "}
                        <span className="normal-case tracking-normal text-[#665f52]/80">
                          (optional)
                        </span>
                      </label>
                      <textarea
                        id="notes"
                        rows={3}
                        placeholder="Budget, travelling with children, a hotel you already like..."
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        className="mt-2 w-full resize-none border-b border-[#d9d2c3] bg-transparent py-3 text-[15px] outline-none transition-colors placeholder:text-[#665f52]/50 focus:border-[#171511]"
                      />
                    </div>

                    {errorMsg && (
                      <p role="alert" className="text-[13px] text-[#a9502b]">
                        {errorMsg}
                      </p>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-[#171511] py-4 text-[12px] uppercase tracking-[0.2em] text-[#f5f1e8] transition-colors hover:bg-[#a9502b] disabled:opacity-60"
                      >
                        {submitting ? "Sending enquiry..." : "Send enquiry"}
                      </button>
                      <p className="mt-3 text-center text-[12px] text-[#665f52]">
                        No payment now. We send a tailored proposal first.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#171511] font-sans-clean text-[#f5f1e8]">
        <div className="mx-auto max-w-[1320px] px-6 pb-12 pt-20">
          <div className="grid gap-12 border-b border-[#f5f1e8]/15 pb-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-baseline gap-3">
                <span className="font-serif-editorial text-[clamp(2.8rem,5.5vw,5rem)] leading-none">
                  Vizuri
                </span>
                <span className="text-[11px] uppercase tracking-[0.3em] text-[#f5f1e8]/60">
                  Travels
                </span>
              </div>
              <p className="mt-6 max-w-[36ch] text-[14px] leading-[1.7] text-[#f5f1e8]/60">
                Travel, beautifully arranged. Visa processing, hotel booking and local tours for
                Doha, Nairobi and Zanzibar.
              </p>
            </div>

            <div className="lg:col-span-3">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#f5f1e8]/55">
                Explore
              </div>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#f5f1e8]/80">
                <li>
                  <a href="#destinations" className="hover:text-[#f5f1e8]">
                    Destinations
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#f5f1e8]">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#journeys" className="hover:text-[#f5f1e8]">
                    Signature trips
                  </a>
                </li>
                <li>
                  <a href="#enquiry" className="hover:text-[#f5f1e8]">
                    Plan a trip
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#f5f1e8]/55">
                Contact
              </div>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#f5f1e8]/80">
                <li>
                  <a href="mailto:hello@vizuritravels.com" className="hover:text-[#f5f1e8]">
                    hello@vizuritravels.com
                  </a>
                </li>
                <li>+234 803 000 0000</li>
                <li>Victoria Island, Lagos</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-8 text-[11px] uppercase tracking-[0.18em] text-[#f5f1e8]/50">
            <p>© 2026 Vizuri Travels</p>
            <p>Lagos · Doha · Nairobi · Zanzibar</p>
            <a href="#top" className="hover:text-[#f5f1e8]">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}