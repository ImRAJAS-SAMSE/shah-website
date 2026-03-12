import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays,
  Clock,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Bell,
  CheckCircle2,
  Filter,
} from "lucide-react";
import Reveal from "../common/Reveal";
import SectionHeader from "../common/SectionHeader";

// Indian Tax Deadlines - recurring annual calendar
const TAX_DEADLINES = [
  // GST
  { month: 1, day: 11, title: "GSTR-1 Filing (Monthly)", category: "GST", description: "Outward supplies return for previous month" },
  { month: 1, day: 13, title: "GSTR-1 Filing (QRMP)", category: "GST", description: "Quarterly GSTR-1 for QRMP scheme taxpayers" },
  { month: 1, day: 20, title: "GSTR-3B Filing", category: "GST", description: "Monthly summary return and tax payment" },
  { month: 2, day: 11, title: "GSTR-1 Filing (Monthly)", category: "GST", description: "Outward supplies return for previous month" },
  { month: 2, day: 20, title: "GSTR-3B Filing", category: "GST", description: "Monthly summary return and tax payment" },
  { month: 3, day: 11, title: "GSTR-1 Filing (Monthly)", category: "GST", description: "Outward supplies return for previous month" },
  { month: 3, day: 15, title: "Advance Tax – 4th Installment", category: "Income Tax", description: "100% of estimated tax liability for FY" },
  { month: 3, day: 20, title: "GSTR-3B Filing", category: "GST", description: "Monthly summary return and tax payment" },
  { month: 3, day: 31, title: "Financial Year Ends", category: "Income Tax", description: "End of fiscal year — complete all FY investments & filings" },
  { month: 4, day: 11, title: "GSTR-1 Filing (Monthly)", category: "GST", description: "Outward supplies return for previous month" },
  { month: 4, day: 13, title: "GSTR-1 Filing (QRMP)", category: "GST", description: "Quarterly GSTR-1 for QRMP scheme taxpayers" },
  { month: 4, day: 20, title: "GSTR-3B Filing", category: "GST", description: "Monthly summary return and tax payment" },
  { month: 5, day: 11, title: "GSTR-1 Filing (Monthly)", category: "GST", description: "Outward supplies return for previous month" },
  { month: 5, day: 20, title: "GSTR-3B Filing", category: "GST", description: "Monthly summary return and tax payment" },
  { month: 6, day: 11, title: "GSTR-1 Filing (Monthly)", category: "GST", description: "Outward supplies return for previous month" },
  { month: 6, day: 15, title: "Advance Tax – 1st Installment", category: "Income Tax", description: "15% of estimated tax liability for FY" },
  { month: 6, day: 20, title: "GSTR-3B Filing", category: "GST", description: "Monthly summary return and tax payment" },
  { month: 7, day: 11, title: "GSTR-1 Filing (Monthly)", category: "GST", description: "Outward supplies return for previous month" },
  { month: 7, day: 13, title: "GSTR-1 Filing (QRMP)", category: "GST", description: "Quarterly GSTR-1 for QRMP scheme taxpayers" },
  { month: 7, day: 20, title: "GSTR-3B Filing", category: "GST", description: "Monthly summary return and tax payment" },
  { month: 7, day: 31, title: "ITR Filing Deadline", category: "Income Tax", description: "Due date for individuals & non-audit cases (non-extended)" },
  { month: 8, day: 11, title: "GSTR-1 Filing (Monthly)", category: "GST", description: "Outward supplies return for previous month" },
  { month: 8, day: 20, title: "GSTR-3B Filing", category: "GST", description: "Monthly summary return and tax payment" },
  { month: 9, day: 11, title: "GSTR-1 Filing (Monthly)", category: "GST", description: "Outward supplies return for previous month" },
  { month: 9, day: 15, title: "Advance Tax – 2nd Installment", category: "Income Tax", description: "45% of estimated tax liability for FY" },
  { month: 9, day: 20, title: "GSTR-3B Filing", category: "GST", description: "Monthly summary return and tax payment" },
  { month: 9, day: 30, title: "Tax Audit Report Due", category: "Income Tax", description: "Due date for filing tax audit report u/s 44AB" },
  { month: 10, day: 11, title: "GSTR-1 Filing (Monthly)", category: "GST", description: "Outward supplies return for previous month" },
  { month: 10, day: 13, title: "GSTR-1 Filing (QRMP)", category: "GST", description: "Quarterly GSTR-1 for QRMP scheme taxpayers" },
  { month: 10, day: 20, title: "GSTR-3B Filing", category: "GST", description: "Monthly summary return and tax payment" },
  { month: 10, day: 31, title: "ITR Filing (Audit Cases)", category: "Income Tax", description: "Due date for audit cases under section 44AB" },
  { month: 11, day: 11, title: "GSTR-1 Filing (Monthly)", category: "GST", description: "Outward supplies return for previous month" },
  { month: 11, day: 20, title: "GSTR-3B Filing", category: "GST", description: "Monthly summary return and tax payment" },
  { month: 12, day: 11, title: "GSTR-1 Filing (Monthly)", category: "GST", description: "Outward supplies return for previous month" },
  { month: 12, day: 15, title: "Advance Tax – 3rd Installment", category: "Income Tax", description: "75% of estimated tax liability for FY" },
  { month: 12, day: 20, title: "GSTR-3B Filing", category: "GST", description: "Monthly summary return and tax payment" },
  { month: 12, day: 31, title: "GSTR-9 Annual Return Due", category: "GST", description: "Annual GST return for the previous financial year" },
  // ROC / Corporate
  { month: 10, day: 30, title: "ROC Annual Filing (AOC-4)", category: "Corporate", description: "Financial statements filing with MCA" },
  { month: 11, day: 29, title: "ROC Annual Return (MGT-7)", category: "Corporate", description: "Annual return filing with MCA" },
];

const CATEGORY_STYLES = {
  GST: {
    bg: "bg-blue-500/10",
    text: "text-blue-700",
    dot: "bg-blue-500",
    border: "border-blue-500/20",
  },
  "Income Tax": {
    bg: "bg-amber-500/10",
    text: "text-amber-700",
    dot: "bg-amber-500",
    border: "border-amber-500/20",
  },
  Corporate: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-700",
    dot: "bg-emerald-500",
    border: "border-emerald-500/20",
  },
};

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function getDaysUntil(month, day) {
  const now = new Date();
  const currentYear = now.getFullYear();
  let target = new Date(currentYear, month - 1, day);
  if (target < now) {
    target = new Date(currentYear + 1, month - 1, day);
  }
  const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
  return diff;
}

function getUrgencyStyle(daysLeft) {
  if (daysLeft <= 3) return { badge: "bg-red-500/10 text-red-700 border-red-500/20", icon: AlertTriangle, label: "Imminent" };
  if (daysLeft <= 7) return { badge: "bg-orange-500/10 text-orange-700 border-orange-500/20", icon: Clock, label: "This Week" };
  if (daysLeft <= 30) return { badge: "bg-yellow-500/10 text-yellow-700 border-yellow-500/20", icon: Bell, label: "This Month" };
  return { badge: "bg-slate-100 text-slate-500 border-slate-200", icon: CheckCircle2, label: `${daysLeft}d` };
}

export default function TaxCalendar() {
  const now = new Date();
  const [viewMonth, setViewMonth] = useState(now.getMonth()); // 0-indexed
  const [filter, setFilter] = useState("All");

  const categories = ["All", "GST", "Income Tax", "Corporate"];

  const deadlines = useMemo(() => {
    let items = TAX_DEADLINES.filter((d) => d.month === viewMonth + 1);
    if (filter !== "All") items = items.filter((d) => d.category === filter);
    return items
      .map((d) => ({ ...d, daysUntil: getDaysUntil(d.month, d.day) }))
      .sort((a, b) => a.day - b.day);
  }, [viewMonth, filter]);

  const nextUpcoming = useMemo(() => {
    return TAX_DEADLINES.map((d) => ({
      ...d,
      daysUntil: getDaysUntil(d.month, d.day),
    }))
      .sort((a, b) => a.daysUntil - b.daysUntil)
      .slice(0, 3);
  }, []);

  const prevMonth = () => setViewMonth((m) => (m === 0 ? 11 : m - 1));
  const nextMonth = () => setViewMonth((m) => (m === 11 ? 0 : m + 1));

  return (
    <section id="tax-calendar" className="relative bg-slate-50 py-24 lg:py-32">
      <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-gold-600/[0.02] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Stay Compliant"
          heading="Tax Compliance Calendar"
          description="Never miss a deadline. Track upcoming Indian tax filing dates for GST, Income Tax, and Corporate compliance."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {/* Upcoming Next (sidebar) */}
          <Reveal className="lg:col-span-1">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-900">
                <Bell className="h-4 w-4 text-gold-600" />
                Next Deadlines
              </h3>
              <div className="mt-5 space-y-4">
                {nextUpcoming.map((d, i) => {
                  const style = CATEGORY_STYLES[d.category];
                  const urgency = getUrgencyStyle(d.daysUntil);
                  const UrgIcon = urgency.icon;
                  return (
                    <div
                      key={`${d.title}-${d.month}-${i}`}
                      className="group rounded-xl border border-slate-100 p-4 transition-all hover:border-gold-600/20 hover:shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${urgency.badge}`}
                            >
                              <UrgIcon className="h-2.5 w-2.5" />
                              {urgency.label}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${style.bg} ${style.text}`}
                            >
                              {d.category}
                            </span>
                          </div>
                          <h4 className="mt-2 text-sm font-semibold text-slate-900">
                            {d.title}
                          </h4>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {d.day} {MONTHS[d.month - 1]}
                          </p>
                        </div>
                        <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-navy-900 text-white">
                          <span className="text-lg font-bold leading-none">
                            {d.day}
                          </span>
                          <span className="text-[9px] uppercase tracking-wider text-slate-400">
                            {MONTHS[d.month - 1].slice(0, 3)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Main Calendar List */}
          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              {/* Month navigation */}
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                <button
                  onClick={prevMonth}
                  className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-50 hover:text-slate-700"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <div className="text-center">
                  <h3 className="font-serif text-xl font-bold text-slate-900">
                    {MONTHS[viewMonth]}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {deadlines.length} deadline{deadlines.length !== 1 ? "s" : ""}
                  </p>
                </div>
                <button
                  onClick={nextMonth}
                  className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-50 hover:text-slate-700"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2 border-b border-slate-100 px-6 py-3">
                <Filter className="mr-1 h-4 w-4 self-center text-slate-400" />
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                      filter === cat
                        ? "bg-navy-900 text-white"
                        : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Deadline Rows */}
              <div className="divide-y divide-slate-50 px-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${viewMonth}-${filter}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {deadlines.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-16 text-center">
                        <CalendarDays className="mb-3 h-10 w-10 text-slate-200" />
                        <p className="text-sm text-slate-400">
                          No deadlines in {MONTHS[viewMonth]}
                          {filter !== "All" ? ` for ${filter}` : ""}
                        </p>
                      </div>
                    ) : (
                      deadlines.map((d, i) => {
                        const style = CATEGORY_STYLES[d.category];
                        const urgency = getUrgencyStyle(d.daysUntil);
                        const UrgIcon = urgency.icon;
                        return (
                          <motion.div
                            key={`${d.title}-${d.day}`}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.04 }}
                            className="group flex items-center gap-4 py-4 sm:gap-6"
                          >
                            {/* Date badge */}
                            <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-slate-100 bg-slate-50 transition-colors group-hover:border-gold-600/20 group-hover:bg-gold-50/40">
                              <span className="text-xl font-bold leading-none text-navy-800">
                                {d.day}
                              </span>
                              <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                                {MONTHS[d.month - 1].slice(0, 3)}
                              </span>
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <h4 className="text-sm font-semibold text-slate-900 truncate">
                                  {d.title}
                                </h4>
                                <span
                                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${style.bg} ${style.text}`}
                                >
                                  {d.category}
                                </span>
                              </div>
                              <p className="mt-0.5 text-xs text-slate-500 truncate">
                                {d.description}
                              </p>
                            </div>

                            {/* Urgency */}
                            <div
                              className={`hidden shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold sm:inline-flex ${urgency.badge}`}
                            >
                              <UrgIcon className="h-3 w-3" />
                              {d.daysUntil <= 30
                                ? urgency.label
                                : `${d.daysUntil}d`}
                            </div>
                          </motion.div>
                        );
                      })
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
