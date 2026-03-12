import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  Scale,
  Star,
  Quote,
} from "lucide-react";
import Reveal from "../common/Reveal";

const CREDENTIALS = [
  {
    icon: GraduationCap,
    title: "Doctorate in Tax Law",
    desc: "Advanced research in Indian taxation jurisprudence",
  },
  {
    icon: Scale,
    title: "Registered Advocate",
    desc: "Enrolled with the Bar Council of Maharashtra & Goa",
  },
  {
    icon: Briefcase,
    title: "15+ Years Experience",
    desc: "Serving individuals, corporates & government bodies",
  },
  {
    icon: Award,
    title: "ISO 9001:2015 Certified",
    desc: "Quality management across all advisory processes",
  },
];

const MILESTONES = [
  { value: "2000+", label: "Cases Handled" },
  { value: "100+", label: "Active Clients" },
  { value: "98%", label: "Success Rate" },
];

export default function Founder() {
  return (
    <section id="founder" className="relative overflow-hidden bg-white py-24 lg:py-32">
      {/* Decorative accents */}
      <div className="absolute left-0 top-1/4 h-72 w-72 rounded-full bg-gold-600/[0.03] blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-navy-600/[0.02] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left: Visual Profile Card */}
          <Reveal className="order-2 lg:order-1">
            <div className="relative">
              {/* Main card */}
              <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-br from-navy-950 to-navy-800 p-1 shadow-2xl shadow-navy-950/20">
                <div className="rounded-[22px] bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 p-8 sm:p-12">
                  {/* Avatar placeholder */}
                  <div className="mx-auto mb-8 flex h-36 w-36 items-center justify-center rounded-full border-4 border-gold-600/30 bg-gradient-to-br from-navy-700 to-navy-800 shadow-xl shadow-navy-950/40">
                    <span className="font-serif text-5xl font-bold text-gradient-gold">
                      SS
                    </span>
                  </div>

                  <div className="text-center">
                    <h3 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                      Dr. Adv. Swapnil M. Shah
                    </h3>
                    <p className="mt-1 text-sm font-medium text-gold-500">
                      B.Com, LL.B, LL.M, D.B.M, Ph.D
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">
                      Registered Lawyer & Tax Expert
                    </p>
                  </div>

                  {/* Milestone Stats */}
                  <div className="mt-8 grid grid-cols-3 gap-4">
                    {MILESTONES.map((m) => (
                      <div key={m.label} className="text-center">
                        <div className="text-2xl font-bold text-white">
                          {m.value}
                        </div>
                        <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-500">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Gold divider */}
                  <div className="my-8 glow-line" />

                  {/* Quote */}
                  <div className="relative">
                    <Quote className="absolute -left-1 -top-2 h-6 w-6 text-gold-600/20" />
                    <p className="pl-7 text-sm italic leading-relaxed text-slate-400">
                      Precision in law isn't just about knowing the rules — it's
                      about strategically applying them to protect what matters
                      most to our clients.
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: 20 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute -bottom-4 -right-2 rounded-2xl border border-gold-600/20 bg-white px-5 py-3 shadow-xl sm:-right-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-600/10">
                    <Star className="h-5 w-5 text-gold-600" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      ISO 9001:2015
                    </div>
                    <div className="text-xs text-slate-500">
                      Certified Firm
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Reveal>

          {/* Right: Bio & Credentials */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold-600/20 bg-gold-600/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-600">
                Meet the Founder
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Led by Expertise.{" "}
                <span className="text-gradient-gold">Driven by Integrity.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
                Dr. Adv. Swapnil M. Shah is a distinguished legal professional
                and tax expert who brings together academic excellence and
                courtroom pragmatism. With extensive experience across taxation,
                corporate law, and litigation, he has built a reputation for
                delivering strategic, result-oriented counsel to a diverse
                clientele across India.
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <p className="mt-4 text-base leading-relaxed text-slate-500">
                His firm operates under ISO 9001:2015 certification — ensuring
                every engagement meets the highest standards of process quality,
                confidentiality, and client satisfaction.
              </p>
            </Reveal>

            {/* Credential Cards */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {CREDENTIALS.map((cred, i) => {
                const Icon = cred.icon;
                return (
                  <Reveal key={cred.title} delay={0.3 + i * 0.08}>
                    <div className="group flex items-start gap-4 rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition-all duration-300 hover:border-gold-600/20 hover:bg-gold-50/30 hover:shadow-sm">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-900/5 text-navy-700 transition-colors group-hover:bg-gold-600/10 group-hover:text-gold-700">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          {cred.title}
                        </h4>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                          {cred.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
