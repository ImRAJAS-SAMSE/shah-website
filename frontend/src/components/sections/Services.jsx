import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Receipt,
  FileText,
  Calculator,
  ClipboardCheck,
  Gavel,
  Landmark,
  ScrollText,
  FileSignature,
  BookOpen,
  Building2,
  Users,
  FolderCheck,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import Reveal from "../common/Reveal";
import SectionHeader from "../common/SectionHeader";

const CATEGORIES = [
  {
    id: "taxation",
    label: "Taxation Services",
    icon: Calculator,
    color: "from-blue-500/10 to-blue-600/5",
    border: "border-blue-500/10 hover:border-blue-500/30",
    iconBg: "bg-blue-500/10 text-blue-600",
    services: [
      {
        icon: Receipt,
        title: "GST Registration & Filing",
        desc: "Complete GST compliance — new registrations, monthly/quarterly returns, annual filings, and resolution of GST notices.",
      },
      {
        icon: FileText,
        title: "Income Tax Returns (ITR)",
        desc: "Accurate and timely ITR filing for individuals, HUFs, firms, and companies with optimized tax planning strategies.",
      },
      {
        icon: ClipboardCheck,
        title: "Tax Audit",
        desc: "Comprehensive statutory and internal tax audits under Section 44AB, ensuring full compliance with the Income Tax Act.",
      },
      {
        icon: Calculator,
        title: "Tax Planning & Advisory",
        desc: "Proactive strategies to legally minimize tax liability while maximizing savings and ensuring full regulatory compliance.",
      },
    ],
  },
  {
    id: "legal",
    label: "Legal & Litigation",
    icon: Gavel,
    color: "from-amber-500/10 to-amber-600/5",
    border: "border-amber-500/10 hover:border-amber-500/30",
    iconBg: "bg-amber-500/10 text-amber-700",
    services: [
      {
        icon: Landmark,
        title: "Tax Tribunal Representation",
        desc: "Aggressive and strategic representation before ITAT and GST Appellate Tribunals with a proven track record.",
      },
      {
        icon: Gavel,
        title: "High Court Representation",
        desc: "Expert advocacy before the Bombay High Court in tax disputes, writs, and appeals demanding the highest level of legal acumen.",
      },
      {
        icon: ScrollText,
        title: "Deed & Contract Drafting",
        desc: "Legally airtight drafting of sale deeds, partnership deeds, MOUs, lease agreements, and commercial contracts.",
      },
      {
        icon: BookOpen,
        title: "Legal Opinion & Advisory",
        desc: "Authoritative written legal opinions and strategic advisory on corporate, tax, and commercial law matters.",
      },
    ],
  },
  {
    id: "corporate",
    label: "Corporate Compliance",
    icon: Building2,
    color: "from-emerald-500/10 to-emerald-600/5",
    border: "border-emerald-500/10 hover:border-emerald-500/30",
    iconBg: "bg-emerald-500/10 text-emerald-600",
    services: [
      {
        icon: Building2,
        title: "Pvt Ltd Company Incorporation",
        desc: "End-to-end registration of Private Limited Companies — from name reservation and DSC/DIN to MOA/AOA and Certificate of Incorporation.",
      },
      {
        icon: Users,
        title: "LLP Registration",
        desc: "Complete Limited Liability Partnership formation, including LLP Agreement drafting, DPIN, and MCA filings.",
      },
      {
        icon: FolderCheck,
        title: "ROC Annual Filings",
        desc: "Timely filing of annual returns (MGT-7), financial statements (AOC-4), and all required MCA compliance forms.",
      },
      {
        icon: ShieldCheck,
        title: "Corporate Compliance",
        desc: "Ongoing compliance management — board resolutions, statutory registers, share transfers, and corporate governance advisory.",
      },
    ],
  },
];

export default function Services() {
  const [activeTab, setActiveTab] = useState("taxation");
  const activeCategory = CATEGORIES.find((c) => c.id === activeTab);

  return (
    <section id="services" className="relative overflow-hidden bg-slate-50 py-24 lg:py-32">
      {/* Subtle background decoration */}
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-gold-600/[0.02] blur-3xl" />
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-navy-600/[0.03] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="What We Offer"
          heading="Comprehensive Legal & Tax Solutions"
          description="From GST filing to High Court representation, we provide end-to-end services with the precision and authority your business demands."
        />

        {/* Category Tabs */}
        <Reveal delay={0.1} className="mt-14">
          <div className="flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`group flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-navy-900 text-white shadow-lg shadow-navy-900/20"
                      : "bg-white text-slate-600 shadow-sm hover:bg-white hover:text-navy-800 hover:shadow-md"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 transition-colors ${
                      isActive ? "text-gold-400" : "text-slate-400 group-hover:text-navy-600"
                    }`}
                  />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Service Cards Grid */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="grid gap-6 sm:grid-cols-2"
            >
              {activeCategory.services.map((svc, i) => {
                const Icon = svc.icon;
                return (
                  <motion.div
                    key={svc.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: i * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`group relative overflow-hidden rounded-2xl border bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${activeCategory.border}`}
                  >
                    {/* Gradient corner accent */}
                    <div
                      className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${activeCategory.color} transition-transform duration-500 group-hover:scale-150`}
                    />

                    <div className="relative">
                      <div
                        className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl ${activeCategory.iconBg} transition-transform duration-300 group-hover:scale-110`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mb-2 text-lg font-bold text-slate-900">
                        {svc.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-500">
                        {svc.desc}
                      </p>
                      <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-navy-700 opacity-0 transition-all duration-300 group-hover:opacity-100">
                        Learn more
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
