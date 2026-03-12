import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  AlertTriangle,
  Loader2,
  CheckCircle2,
  User,
  Mail,
  Phone,
  MessageSquare,
  FileText,
  Zap,
  Shield,
  Clock,
} from "lucide-react";
import Reveal from "../common/Reveal";
import SectionHeader from "../common/SectionHeader";
import api from "../../api/axios";

const SERVICES = [
  "GST Registration",
  "GST Filing",
  "Income Tax Return (ITR)",
  "Tax Audit",
  "Tax Planning & Advisory",
  "Tax Tribunal Representation",
  "High Court Representation",
  "Deed Drafting",
  "Contract Drafting",
  "Legal Opinion",
  "Pvt Ltd Incorporation",
  "LLP Registration",
  "ROC Annual Filings",
  "Company Compliance",
  "Other",
];

const URGENCY_LEVELS = [
  {
    value: "Standard",
    label: "Standard Inquiry",
    icon: Clock,
    desc: "General inquiry — we'll respond within 24–48 hours",
    color: "border-slate-200 bg-slate-50 text-slate-700",
    selected: "border-blue-500 bg-blue-50 text-blue-700 ring-2 ring-blue-500/20",
  },
  {
    value: "Urgent Tax Notice",
    label: "Urgent Tax Notice",
    icon: Zap,
    desc: "Received a notice from IT/GST department — priority handling",
    color: "border-amber-200 bg-amber-50 text-amber-700",
    selected: "border-amber-500 bg-amber-50 text-amber-700 ring-2 ring-amber-500/20",
  },
  {
    value: "Court Summon",
    label: "Court Summon",
    icon: AlertTriangle,
    desc: "Court hearing or summon — immediate legal attention needed",
    color: "border-red-200 bg-red-50 text-red-700",
    selected: "border-red-500 bg-red-50 text-red-700 ring-2 ring-red-500/20",
  },
];

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  service: "",
  urgency: "Standard",
  subject: "",
  message: "",
};

function InputField({ icon: Icon, label, error, ...props }) {
  return (
    <div>
      <label className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-700">
        <Icon className="h-3.5 w-3.5 text-slate-400" />
        {label}
      </label>
      <input
        {...props}
        className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-navy-500 focus:ring-2 focus:ring-navy-500/10 ${
          error ? "border-red-300 bg-red-50/50" : "border-slate-200 bg-white hover:border-slate-300"
        }`}
      />
      {error && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverMsg, setServerMsg] = useState("");

  const update = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2)
      errs.fullName = "Name must be at least 2 characters";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Valid email is required";
    if (!/^[+]?[\d\s()-]{10,15}$/.test(form.phone))
      errs.phone = "Valid phone number is required";
    if (!form.service) errs.service = "Please select a service";
    if (!form.subject.trim() || form.subject.trim().length < 5)
      errs.subject = "Subject must be at least 5 characters";
    if (!form.message.trim() || form.message.trim().length < 20)
      errs.message = "Message must be at least 20 characters";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    try {
      const res = await api.post("/inquiries", form);
      setStatus("success");
      setServerMsg(res.data.message || "Your inquiry has been submitted!");
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus("error");
      const msg =
        err.response?.data?.error ||
        err.response?.data?.details?.join(", ") ||
        "Something went wrong. Please try again or call us directly.";
      setServerMsg(msg);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="absolute -left-20 top-1/2 h-80 w-80 rounded-full bg-gold-600/[0.02] blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-navy-600/[0.02] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Get in Touch"
          heading="Schedule a Consultation"
          description="Whether it's a standard inquiry, an urgent tax notice, or a court summon — we're here to help. Fill out the form and we'll prioritize your request accordingly."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-5">
          {/* Left Info Panel */}
          <Reveal className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-100 bg-gradient-to-br from-navy-950 to-navy-900 p-8 text-white shadow-xl">
              <h3 className="font-serif text-2xl font-bold">
                Why Clients Choose Us
              </h3>
              <div className="mt-2 h-1 w-12 rounded-full bg-gradient-to-r from-gold-600 to-gold-400" />

              <div className="mt-8 space-y-6">
                {[
                  { icon: Shield, title: "ISO 9001:2015 Certified", desc: "Quality-assured processes across all engagements" },
                  { icon: Clock, title: "Priority Response", desc: "Urgent matters get same-day attention from senior counsel" },
                  { icon: Zap, title: "15+ Years Experience", desc: "Deep expertise in Indian tax law and corporate compliance" },
                  { icon: CheckCircle2, title: "98% Success Rate", desc: "Proven track record across tribunals and courts" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5">
                        <Icon className="h-5 w-5 text-gold-500" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">{item.title}</h4>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 glow-line" />

              <div className="mt-6 text-center">
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Or call us directly
                </p>
                <a
                  href="tel:+919762861008"
                  className="mt-2 inline-block text-2xl font-bold text-gold-400 transition-colors hover:text-gold-300"
                >
                  +91 97628 61008
                </a>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[500px] flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 p-12 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                    <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-bold text-emerald-900">
                    Inquiry Submitted
                  </h3>
                  <p className="mt-3 max-w-md text-sm text-emerald-700">
                    {serverMsg}
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-8 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
                  noValidate
                >
                  {/* Urgency Selector */}
                  <div className="mb-8">
                    <label className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                      <AlertTriangle className="h-3.5 w-3.5 text-slate-400" />
                      Urgency Level
                    </label>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {URGENCY_LEVELS.map((level) => {
                        const Icon = level.icon;
                        const isSelected = form.urgency === level.value;
                        return (
                          <button
                            key={level.value}
                            type="button"
                            onClick={() => update("urgency", level.value)}
                            className={`group relative rounded-xl border p-4 text-left transition-all duration-200 ${
                              isSelected ? level.selected : `${level.color} hover:shadow-sm`
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <Icon className="h-4 w-4" />
                              <span className="text-sm font-bold">
                                {level.label}
                              </span>
                            </div>
                            <p className="mt-1 text-[11px] leading-relaxed opacity-70">
                              {level.desc}
                            </p>
                            {isSelected && (
                              <motion.div
                                layoutId="urgency-check"
                                className="absolute right-3 top-3"
                              >
                                <CheckCircle2 className="h-4 w-4" />
                              </motion.div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name + Email row */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <InputField
                      icon={User}
                      label="Full Name"
                      placeholder="Rajesh Kumar"
                      value={form.fullName}
                      onChange={(e) => update("fullName", e.target.value)}
                      error={errors.fullName}
                    />
                    <InputField
                      icon={Mail}
                      label="Email Address"
                      type="email"
                      placeholder="rajesh@example.com"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      error={errors.email}
                    />
                  </div>

                  {/* Phone + Service row */}
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <InputField
                      icon={Phone}
                      label="Phone Number"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      error={errors.phone}
                    />
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                        <FileText className="h-3.5 w-3.5 text-slate-400" />
                        Service Required
                      </label>
                      <select
                        value={form.service}
                        onChange={(e) => update("service", e.target.value)}
                        className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-navy-500 focus:ring-2 focus:ring-navy-500/10 ${
                          errors.service
                            ? "border-red-300 bg-red-50/50 text-red-700"
                            : form.service
                            ? "border-slate-200 bg-white text-slate-900"
                            : "border-slate-200 bg-white text-slate-400"
                        }`}
                      >
                        <option value="">Select a service...</option>
                        {SERVICES.map((svc) => (
                          <option key={svc} value={svc}>
                            {svc}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1 text-xs text-red-600">{errors.service}</p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="mt-5">
                    <InputField
                      icon={MessageSquare}
                      label="Subject"
                      placeholder="Brief subject of your inquiry"
                      value={form.subject}
                      onChange={(e) => update("subject", e.target.value)}
                      error={errors.subject}
                    />
                  </div>

                  {/* Message */}
                  <div className="mt-5">
                    <label className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                      <MessageSquare className="h-3.5 w-3.5 text-slate-400" />
                      Message
                    </label>
                    <textarea
                      rows={5}
                      placeholder="Describe your situation in detail so we can serve you better..."
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      className={`w-full resize-none rounded-xl border px-4 py-3 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-navy-500 focus:ring-2 focus:ring-navy-500/10 ${
                        errors.message ? "border-red-300 bg-red-50/50" : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  {/* Error banner */}
                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                      {serverMsg}
                    </motion.div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-navy-800 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-navy-900/20 transition-all duration-300 hover:shadow-navy-900/40 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Inquiry
                      </>
                    )}
                  </button>

                  <p className="mt-4 text-center text-xs text-slate-400">
                    Your information is secure and will never be shared with third parties.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
