
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react";

const cols = [
  {
    title: "Explore",
    links: [
      { label: "New Arrivals", href: "#collections" },
      { label: "Collections", href: "#collections" },
      { label: "Our Story", href: "#about" },
    ],
  },
  {
    title: "Discover",
    links: [
      { label: "About April", href: "#about" },
      { label: "Sustainability", href: "#sustainability" },
      { label: "Our Philosophy", href: "#about" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Aprilrhainvintage@gmail.com", href: "mailto:aprilrhainvintage@gmail.com" },
      { label: "8597978408", href: "tel:+18597978408" },
      { label: "Lexington, Kentucky", href: "https://maps.google.com/?q=Lexington+Kentucky" },
    ],
  },
];

export const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-vela-charcoal px-6 py-20 text-vela-cream md:px-10"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Brand */}
        <div className="border-b border-vela-cream/10 pb-12 text-center">
          <h2 className="font-display text-6xl font-light tracking-vela md:text-8xl">
            APRIL RHAIN
          </h2>
          <p className="mt-2 font-display text-xl italic text-vela-cream/70">
            Vintage Fashion. Timeless Stories.
          </p>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 md:grid-cols-3">
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="mb-5 text-xs uppercase tracking-wider-2 text-vela-terracotta">
                {c.title}
              </h4>

              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-vela-cream/70 transition hover:text-vela-terracotta"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Media */}
        <div className="flex flex-col items-center justify-between gap-8 border-t border-vela-cream/10 pt-10 md:flex-row">
          <div className="flex gap-6">
            <a
              href="https://www.instagram.com/aprilrhain/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-vela-cream/60 transition hover:text-vela-terracotta"
            >
              <Instagram size={20} strokeWidth={1.4} />
            </a>

            <a
              href="https://www.facebook.com/april.rhain.90/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-vela-cream/60 transition hover:text-vela-terracotta"
            >
              <Facebook size={20} strokeWidth={1.4} />
            </a>

            <a
              href="mailto:aprilrhainvintage@gmail.com"
              aria-label="Email"
              className="text-vela-cream/60 transition hover:text-vela-terracotta"
            >
              <Mail size={20} strokeWidth={1.4} />
            </a>

            <a
              href="tel:+918597978408"
              aria-label="Phone"
              className="text-vela-cream/60 transition hover:text-vela-terracotta"
            >
              <Phone size={20} strokeWidth={1.4} />
            </a>
          </div>

          <div className="flex items-center gap-2 text-xs text-vela-cream/60">
            <MapPin size={15} />
            Lexington, Kentucky
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-vela-cream/10 pt-8 text-xs text-vela-cream/40 md:flex-row">
          <p>© {new Date().getFullYear()} APRIL RHAIN. All rights reserved.</p>
          <p>Vintage Fashion. Timeless Stories.</p>
        </div>

      </div>
    </footer>
  );
};
