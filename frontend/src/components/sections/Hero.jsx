import { motion } from "framer-motion";
import {
  Shield,
  Scale,
  Award,
  ArrowRight,
  Phone,
  CheckCircle2,
} from "lucide-react";

const STATS = [
  { value: "15+", label: "Years Experience" },
  { value: "2000+", label: "Cases Handled" },
  { value: "98%", label: "Success Rate" },
  { value: "100+", label: "Active Clients" },
];

const TRUST_BADGES = [
  "GST & Income Tax Experts",
  "High Court Representation",
  "Company Incorporation",
];

// Stagger children animation
const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-hero">
      {/* Grid pattern overlay */}
      <div className="hero-pattern absolute inset-0" />

      {/* Radial glow from top-right */}
      <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-gold-600/5 blur-3xl" />
      <div className="absolute -left-40 top-1/2 h-[500px] w-[500px] rounded-full bg-navy-600/20 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-20 pt-28 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* ISO Badge */}
          <motion.div variants={fadeUp} className="mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-600/20 bg-gold-600/5 px-4 py-2 backdrop-blur-sm">
              <Award className="h-4 w-4 text-gold-500" />
              <span className="text-xs font-semibold tracking-wide text-gold-400">
                ISO 9001:2015 CERTIFIED FIRM
              </span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={fadeUp}
            className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Precision in{" "}
            <span className="text-gradient-gold">Law</span>
            <br />
            Excellence in{" "}
            <span className="text-gradient-gold">Tax</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400 sm:text-xl"
          >
            Led by{" "}
            <span className="font-semibold text-white">
              Dr. Adv. Swapnil M. Shah
            </span>
            , we deliver authoritative legal counsel and strategic tax
            advisory to individuals and businesses across India.
          </motion.p>

          {/* Trust Badges */}
          <motion.div
            variants={fadeUp}
            className="mt-6 flex flex-wrap gap-3"
          >
            {TRUST_BADGES.map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300"
              >
                <CheckCircle2 className="h-3 w-3 text-gold-500" />
                {badge}
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <button
              onClick={() => handleScroll("contact")}
              className="group flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-600 to-gold-500 px-8 py-4 text-sm font-bold uppercase tracking-wide text-navy-950 shadow-xl shadow-gold-600/20 transition-all duration-300 hover:shadow-gold-500/40 hover:brightness-110"
            >
              Book Free Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="tel:+919762861008"
              className="group flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10"
            >
              <Phone className="h-4 w-4 text-gold-500 transition-transform group-hover:rotate-12" />
              Call Now
            </a>
          </motion.div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm sm:grid-cols-4"
        >
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center justify-center px-6 py-8 ${
                i > 0 ? "border-l border-white/5" : ""
              }`}
            >
              <span className="text-3xl font-bold text-white sm:text-4xl">
                {stat.value}
              </span>
              <span className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="glow-line" />
        </div>
      </div>

      {/* Floating decorative scales icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.03, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="absolute bottom-10 right-10 hidden lg:block"
      >
        <Scale className="h-96 w-96 text-gold-500" strokeWidth={0.5} />
      </motion.div>
    </section>
  );
}
