"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, MessageSquare, RefreshCcw } from "lucide-react";
import { generateWhatsAppLink, type ProjectInquiryData } from "@/lib/whatsapp";
import SectionHeader from "@/components/ui/SectionHeader";
import RevealSection from "@/components/ui/RevealSection";

const SERVICE_OPTIONS = [
  "Website",
  "Video / Editing",
  "Photography / Shoot",
  "Event",
  "Branding",
  "Other",
];

const BUDGET_OPTIONS = [
  "₹2,500 – ₹5,000",
  "₹5,000 – ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000+ / Custom Budget",
];

export default function ContactSection() {
  const [formData, setFormData] = useState<ProjectInquiryData>({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "Website",
    budget: BUDGET_OPTIONS[0],
    description: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ProjectInquiryData, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const formLoadedAt = useRef<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [whatsAppLink, setWhatsAppLink] = useState("");

  useEffect(() => {
    formLoadedAt.current = Date.now();
  }, []);

  const validate = () => {
    const errs: Partial<Record<keyof ProjectInquiryData, string>> = {};

    if (!formData.name.trim()) errs.name = "Please enter your name";
    if (!formData.email.trim()) {
      errs.email = "Please enter your email address";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      errs.phone = "Please enter your contact number";
    } else if (formData.phone.replace(/[^0-9]/g, "").length < 7) {
      errs.phone = "Please enter a valid phone number";
    }

    if (!formData.budget || !BUDGET_OPTIONS.includes(formData.budget)) {
      errs.budget = "Please select a budget range";
    }

    if (!formData.description.trim() || formData.description.length < 10) {
      errs.description = "Please share a brief project summary (min 10 characters)";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || isSuccess) return;
    setSubmitError(null);
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          website: honeypot,
          formLoadedAt: formLoadedAt.current,
        }),
      });

      if (!res.ok && res.status !== 409) {
        const data = await res.json().catch(() => ({}));
        setSubmitError(
          typeof data?.error === "string"
            ? data.error
            : "Could not submit your request. Please try again."
        );
        setIsSubmitting(false);
        return;
      }
    } catch (err) {
      console.warn("Could not record enquiry in backend:", err);
      setSubmitError("Network error while submitting. Please try again.");
      setIsSubmitting(false);
      return;
    }

    const link = generateWhatsAppLink(formData);
    setWhatsAppLink(link);
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      company: "",
      email: "",
      phone: "",
      service: "Website",
      budget: BUDGET_OPTIONS[0],
      description: "",
    });
    setErrors({});
    setSubmitError(null);
    setHoneypot("");
    formLoadedAt.current = Date.now();
    setIsSuccess(false);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#141519] text-[#faf8f4] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <SectionHeader
          label="Inquiry & Collaboration"
          number="08"
          title="HAVE A PROJECT IN MIND?"
          subtitle="Tell us what you're building. Let's create something worth remembering."
          theme="dark"
        />

        <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mt-10">
          {/* Direct Studio Contact Info */}
          <div className="lg:col-span-4 space-y-8">
            <div className="p-8 rounded-2xl bg-[#1c1e24] border border-white/10 space-y-6">
              <span className="text-[11px] font-mono tracking-[0.25em] text-[#d95f2b] font-bold uppercase block">
                {"// Direct Line"}
              </span>
              <p className="font-display text-xl font-bold text-[#faf8f4] tracking-tight">
                Ready to accelerate your next creative milestone?
              </p>
              <p className="text-sm text-[#a6aab5] leading-relaxed">
                Whether you need a bespoke web app, cinema-grade video production, a commercial photo series, or full event execution, our studio team reviews every inquiry directly.
              </p>

              <div className="pt-4 border-t border-white/10 space-y-4">
                <div>
                  <span className="text-xs font-mono text-[#a6aab5]/70 block">STUDIO EMAIL</span>
                  <a
                    href="mailto:hello@nexorastudio.com"
                    className="text-sm font-semibold text-[#faf8f4] hover:text-[#2563eb] transition-colors"
                  >
                    hello@nexorastudio.com
                  </a>
                </div>

                <div>
                  <span className="text-xs font-mono text-[#a6aab5]/70 block">STUDIO TEAM</span>
                  <p className="text-sm font-semibold text-[#faf8f4]">
                    Abhijeet • Aryan • Shrushti
                  </p>
                </div>

                <div>
                  <span className="text-xs font-mono text-[#a6aab5]/70 block">RESPONSE TIME</span>
                  <p className="text-sm text-[#a6aab5]">Within 24 business hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Warm Ivory / White Editorial Form Container */}
          <div className="lg:col-span-8">
            <div className="p-7 sm:p-11 rounded-3xl bg-[#faf8f4] text-[#141519] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.45)] relative overflow-hidden">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success-state"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4 }}
                    className="text-center py-12 space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-600/30 flex items-center justify-center mx-auto text-emerald-700">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-[#141519] uppercase">
                        THANK YOU. <br />
                        WE&apos;VE RECEIVED YOUR PROJECT REQUEST.
                      </h3>
                      <p className="text-sm sm:text-base text-[#555863] max-w-md mx-auto">
                        Our team is reviewing your brief. For fastest communication, connect directly with us on WhatsApp with your submitted details.
                      </p>
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                      <a
                        href={whatsAppLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-8 py-4 rounded-full bg-emerald-600 text-white text-xs font-mono font-bold tracking-widest hover:bg-emerald-700 transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>CHAT ON WHATSAPP</span>
                      </a>

                      <button
                        onClick={resetForm}
                        className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-[#141519] text-xs font-mono font-bold tracking-widest border border-[#141519]/15 hover:border-[#141519]/40 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <RefreshCcw className="w-3.5 h-3.5" />
                        <span>SUBMIT ANOTHER BRIEF</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form-state"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-7"
                  >
                    {/* Hidden spam honeypot field (invisible to human visitors) */}
                    <input
                      type="text"
                      name="website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                    {/* Row 1: Name & Company */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-mono font-semibold tracking-wider text-[#141519] uppercase block">
                          Your Name <span className="text-[#d95f2b]">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#141519]/15 text-[#141519] placeholder-[#555863]/60 focus:outline-none focus:border-[#1d4ed8] transition-colors text-sm"
                        />
                        {errors.name && (
                          <p className="text-xs text-[#d95f2b] font-mono">{errors.name}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-mono font-semibold tracking-wider text-[#141519] uppercase block">
                          Company / Brand (Optional)
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="e.g. Apex Media or Personal"
                          className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#141519]/15 text-[#141519] placeholder-[#555863]/60 focus:outline-none focus:border-[#1d4ed8] transition-colors text-sm"
                        />
                      </div>
                    </div>

                    {/* Row 2: Email & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-mono font-semibold tracking-wider text-[#141519] uppercase block">
                          Email Address <span className="text-[#d95f2b]">*</span>
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@domain.com"
                          className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#141519]/15 text-[#141519] placeholder-[#555863]/60 focus:outline-none focus:border-[#1d4ed8] transition-colors text-sm"
                        />
                        {errors.email && (
                          <p className="text-xs text-[#d95f2b] font-mono">{errors.email}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-mono font-semibold tracking-wider text-[#141519] uppercase block">
                          Phone / WhatsApp Number <span className="text-[#d95f2b]">*</span>
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#141519]/15 text-[#141519] placeholder-[#555863]/60 focus:outline-none focus:border-[#1d4ed8] transition-colors text-sm"
                        />
                        {errors.phone && (
                          <p className="text-xs text-[#d95f2b] font-mono">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    {/* Row 3: Service Selection */}
                    <div className="space-y-3">
                      <label className="text-xs font-mono font-semibold tracking-wider text-[#141519] uppercase block">
                        Service Required <span className="text-[#d95f2b]">*</span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {SERVICE_OPTIONS.map((srv) => {
                          const isSelected = formData.service === srv;
                          return (
                            <button
                              type="button"
                              key={srv}
                              onClick={() => setFormData({ ...formData, service: srv })}
                              className={`p-3 rounded-xl text-xs font-mono text-left transition-all border cursor-pointer ${
                                isSelected
                                  ? "bg-[#1d4ed8] text-white font-bold border-[#1d4ed8]"
                                  : "bg-white text-[#555863] border-[#141519]/12 hover:border-[#141519]/40 hover:text-[#141519]"
                              }`}
                            >
                              {srv}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Row 4: Budget Range */}
                    <div className="space-y-3">
                      <label className="text-xs font-mono font-semibold tracking-wider text-[#141519] uppercase block">
                        Budget Range <span className="text-[#d95f2b]">*</span>
                      </label>
                      <div
                        role="radiogroup"
                        aria-label="Budget Range"
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5"
                      >
                        {BUDGET_OPTIONS.map((bgt, idx) => {
                          const isSelected = formData.budget === bgt;
                          const isLast = idx === BUDGET_OPTIONS.length - 1;
                          return (
                            <button
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              key={bgt}
                              onClick={() => setFormData((prev) => ({ ...prev, budget: bgt }))}
                              className={`p-3 rounded-xl text-xs font-mono text-center transition-all border cursor-pointer ${
                                isLast ? "sm:col-span-2 lg:col-span-2" : ""
                              } ${
                                isSelected
                                  ? "bg-[#1d4ed8] text-white font-bold border-[#1d4ed8]"
                                  : "bg-white text-[#555863] border-[#141519]/12 hover:border-[#141519]/40 hover:text-[#141519]"
                              }`}
                            >
                              {bgt}
                            </button>
                          );
                        })}
                      </div>
                      {errors.budget && (
                        <p className="text-xs text-[#d95f2b] font-mono">{errors.budget}</p>
                      )}
                    </div>

                    {/* Row 5: Description */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono font-semibold tracking-wider text-[#141519] uppercase block">
                        Project Description <span className="text-[#d95f2b]">*</span>
                      </label>
                      <textarea
                        rows={4}
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Tell us about the project goals, target audience, preferred visual aesthetic, and deadline..."
                        className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#141519]/15 text-[#141519] placeholder-[#555863]/60 focus:outline-none focus:border-[#1d4ed8] transition-colors text-sm resize-none"
                      />
                      {errors.description && (
                        <p className="text-xs text-[#d95f2b] font-mono">{errors.description}</p>
                      )}
                    </div>

                    {submitError && (
                      <p className="text-xs text-[#d95f2b] font-mono">{submitError}</p>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="editorial-btn-cobalt w-full py-4 rounded-full text-xs font-mono font-bold tracking-widest uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>PROCESSING INQUIRY...</span>
                      ) : (
                        <>
                          <span>SUBMIT PROJECT REQUEST</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
