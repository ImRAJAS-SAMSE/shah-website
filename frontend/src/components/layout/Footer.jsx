import {
  Scale,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
} from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "About the Founder", href: "/#founder" },
  { label: "Tax Calendar", href: "/#tax-calendar" },
  { label: "Contact Us", href: "/#contact" },
];

const SERVICES = [
  "GST Registration & Filing",
  "Income Tax Returns",
  "Tax Audit & Planning",
  "Tax Tribunal & High Court",
  "Company Incorporation",
  "ROC Compliance",
];

export default function Footer() {
  const year = new Date().getFullYear();

  const handleClick = (e, href) => {
    if (href === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (href.startsWith("/#")) {
      e.preventDefault();
      const id = href.slice(2);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-navy-950 text-slate-400">
      {/* Gold accent line */}
      <div className="glow-line" />

      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-gold-600 to-gold-400">
                <Scale className="h-5 w-5 text-navy-950" strokeWidth={2.5} />
              </div>
              <div>
                <span className="text-lg font-bold text-white font-serif">
                  SS<span className="text-gold-500"> LAW</span>
                </span>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-500">
                  & Tax Advisors
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              Trusted legal and tax advisory led by Dr. Adv. Swapnil M. Shah.
              ISO 9001:2015 Certified firm delivering precision, integrity, and
              results.
            </p>
            {/* ISO Badge */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold-600/20 bg-gold-600/5 px-3 py-1.5">
              <div className="h-2 w-2 rounded-full bg-gold-500" />
              <span className="text-xs font-semibold text-gold-500">
                ISO 9001:2015 Certified
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className="group flex items-center gap-1 text-sm transition-colors hover:text-gold-500"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((svc) => (
                <li key={svc} className="text-sm">
                  {svc}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                <span>
                  Office No A 83, 2nd Floor,
                  <br />
                  K K Market, Dhankawadi,
                  <br />
                  Pune 411043
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 shrink-0 text-gold-600" />
                <a href="tel:+919762861008" className="hover:text-white">
                  +91 97628 61008
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 shrink-0 text-gold-600" />
                <a
                  href="mailto:Swapnilshahasso@gmail.com"
                  className="hover:text-white"
                >
                  Swapnilshahasso@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Clock className="h-4 w-4 shrink-0 text-gold-600" />
                <span>Mon – Sat: 10 AM – 7 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-xs text-slate-600">
            &copy; {year} Swapnil Shah and Associate. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-600">
            <a href="/#contact" onClick={(e) => handleClick(e, "/#contact")} className="hover:text-slate-400">
              Privacy Policy
            </a>
            <a href="/#contact" onClick={(e) => handleClick(e, "/#contact")} className="hover:text-slate-400">
              Terms of Service
            </a>
            <a href="/#contact" onClick={(e) => handleClick(e, "/#contact")} className="hover:text-slate-400">
              Disclaimer
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
