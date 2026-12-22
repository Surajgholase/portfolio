"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import { PROFILE } from "@/lib/portfolio-data";

const EMAILJS_SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const EMAILJS_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const EMAILJS_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

const isEmailJsConfigured =
  Boolean(EMAILJS_SERVICE_ID) &&
  Boolean(EMAILJS_TEMPLATE_ID) &&
  Boolean(EMAILJS_PUBLIC_KEY) &&
  EMAILJS_SERVICE_ID !== "your_service_id" &&
  EMAILJS_TEMPLATE_ID !== "your_template_id" &&
  EMAILJS_PUBLIC_KEY !== "your_public_key";

type FormValues = {
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitState = "idle" | "submitting" | "success" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.from_name.trim().length < 2) {
    errors.from_name = "Please enter your full name (at least 2 characters).";
  }
  if (!EMAIL_PATTERN.test(values.from_email.trim())) {
    errors.from_email = "Please enter a valid email address.";
  }
  if (values.subject.trim().length < 3) {
    errors.subject = "Please add a short subject (at least 3 characters).";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please write a message of at least 10 characters.";
  }
  return errors;
}

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const isSubmittingRef = useRef(false);

  const [values, setValues] = useState<FormValues>({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitState>("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleChange =
    (field: keyof FormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const next = e.target.value;
      setValues((prev) => ({ ...prev, [field]: next }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
      if (status === "error" || status === "success") {
        setStatus("idle");
        setFeedback("");
      }
    };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Prevent duplicate submissions
    if (isSubmittingRef.current) return;

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      setFeedback("Please review the highlighted fields and try again.");
      return;
    }

    if (!isEmailJsConfigured) {
      setStatus("error");
      setFeedback(
        "Direct email delivery is not configured in this environment yet. Your message has been kept below—please use the email button to send it directly via your mail client."
      );
      return;
    }

    isSubmittingRef.current = true;
    setStatus("submitting");
    setFeedback("");

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setFeedback("Thank you! Your message has been sent successfully.");
      setValues({ from_name: "", from_email: "", subject: "", message: "" });
      setErrors({});
    } catch {
      // Preserve entered form values on failure
      setStatus("error");
      setFeedback(
        "Unable to send your message right now. Your details are preserved—please try again or email me directly."
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    values.subject || "Hello Janba — Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    `${values.message}\n\n— ${values.from_name || ""}${
      values.from_email ? ` (${values.from_email})` : ""
    }`
  )}`;

  return (
    <section
      id="contact"
      className="relative bg-[#FAF9F5] paper-grain py-20 sm:py-28 lg:py-32"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
        {/* Warm Architectural Peach Panel with subtle SVG topographic contour lines */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-[#E5CBBB] bg-[#F5E6DB]"
        >
          {/* Decorative Terracotta Topographic Contour Waves with subtle drift */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 420"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -inset-x-6 bottom-0 h-[55%] w-[calc(100%+3rem)] opacity-35 animate-contour-drift"
          >
            <path
              d="M-40 310 C180 220, 360 360, 620 260 C880 160, 1020 280, 1240 210"
              stroke="#C85A1E"
              strokeWidth="1"
            />
            <path
              d="M-40 340 C200 250, 390 390, 640 290 C890 190, 1040 310, 1240 240"
              stroke="#C85A1E"
              strokeWidth="1"
            />
            <path
              d="M-40 370 C220 280, 410 410, 660 320 C900 220, 1060 340, 1240 270"
              stroke="#C85A1E"
              strokeWidth="1"
            />
            <path
              d="M-40 400 C240 310, 440 420, 690 350 C920 260, 1080 370, 1240 300"
              stroke="#C85A1E"
              strokeWidth="1"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 p-7 sm:p-10 lg:p-14 xl:p-16 items-start">
            {/* Left — Editorial Heading & Direct Contact Details */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A84915]">
                    07
                  </span>
                  <span className="w-8 h-[1px] bg-[#C85A1E]/40" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#784A32]">
                    Contact
                  </span>
                </div>

                <h2 className="font-editorial text-[2.4rem] sm:text-[3.1rem] lg:text-[3.3rem] leading-[1.06] tracking-[-0.02em] text-[#141414]">
                  Have an idea?{" "}
                  <span className="italic text-[#A84915]">
                    Let&apos;s build something meaningful.
                  </span>
                </h2>

                <p className="mt-5 text-[15px] leading-[1.7] text-[#4C3A31] max-w-md">
                  I&apos;m always interested in connecting with developers,
                  recruiters, and teams working on interesting technology.
                </p>
              </div>

              {/* Contact Info Cards */}
              <div className="space-y-4">
                <div className="bg-[#FAF9F5]/85 backdrop-blur-sm border border-[#E2C8B8] rounded-lg p-3 sm:p-4 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <span className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-[#141414] text-[#FAF9F5] flex items-center justify-center shrink-0">
                      <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#784A32]">
                        Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-[11px] sm:text-[14px] font-semibold text-[#141414] hover:text-[#A84915] transition-colors whitespace-nowrap block"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#D5BFB2] text-[#4C3A31] hover:bg-[#141414] hover:text-[#FAF9F5] hover:border-[#141414] transition-colors shrink-0"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-[#1E9E52]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <div className="bg-[#FAF9F5]/85 backdrop-blur-sm border border-[#E2C8B8] rounded-lg p-4 flex items-center gap-3">
                  <span className="h-9 w-9 rounded-full bg-[#FAF9F5] border border-[#D5BFB2] text-[#A84915] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#784A32]">
                      Location
                    </p>
                    <p className="text-[14px] font-semibold text-[#141414]">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#FAF9F5] border border-[#D5BFB2] text-[12px] font-semibold text-[#141414] hover:bg-[#141414] hover:text-[#FAF9F5] hover:border-[#141414] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#FAF9F5] border border-[#D5BFB2] text-[12px] font-semibold text-[#141414] hover:bg-[#141414] hover:text-[#FAF9F5] hover:border-[#141414] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right — Elevated Pure White Contact Form Card */}
            <div className="lg:col-span-7">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#FFFFFF] border border-[#E2C8B8] rounded-xl p-6 sm:p-8 lg:p-10 shadow-[0_18px_45px_rgba(76,58,49,0.08)] space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#5D5F5F] mb-2"
                    >
                      Full Name <span className="text-[#C85A1E]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="from_name"
                      type="text"
                      autoComplete="name"
                      required
                      aria-invalid={Boolean(errors.from_name)}
                      aria-describedby={
                        errors.from_name ? "contact-name-error" : undefined
                      }
                      value={values.from_name}
                      onChange={handleChange("from_name")}
                      placeholder="Your full name"
                      className={`w-full px-4 py-3 rounded-lg bg-[#FAF9F5] border text-[14px] text-[#111211] placeholder:text-[#9A988F] transition-colors focus:outline-none focus:ring-2 focus:ring-[#EA6C11]/20 ${
                        errors.from_name
                          ? "border-[#C43E2F]"
                          : "border-[#C6C6C6] focus:border-[#EA6C11]"
                      }`}
                    />
                    {errors.from_name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 text-[12px] text-[#B9382C]"
                      >
                        {errors.from_name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#5D5F5F] mb-2"
                    >
                      Email Address <span className="text-[#C85A1E]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="from_email"
                      type="email"
                      autoComplete="email"
                      required
                      aria-invalid={Boolean(errors.from_email)}
                      aria-describedby={
                        errors.from_email ? "contact-email-error" : undefined
                      }
                      value={values.from_email}
                      onChange={handleChange("from_email")}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-lg bg-[#FAF9F5] border text-[14px] text-[#111211] placeholder:text-[#9A988F] transition-colors focus:outline-none focus:ring-2 focus:ring-[#EA6C11]/20 ${
                        errors.from_email
                          ? "border-[#C43E2F]"
                          : "border-[#C6C6C6] focus:border-[#EA6C11]"
                      }`}
                    />
                    {errors.from_email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-[12px] text-[#B9382C]"
                      >
                        {errors.from_email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#5D5F5F] mb-2"
                  >
                    Subject <span className="text-[#C85A1E]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? "contact-subject-error" : undefined
                    }
                    value={values.subject}
                    onChange={handleChange("subject")}
                    placeholder="Software Engineering Opportunity / Project Discussion"
                    className={`w-full px-4 py-3 rounded-lg bg-[#FAF9F5] border text-[14px] text-[#111211] placeholder:text-[#9A988F] transition-colors focus:outline-none focus:ring-2 focus:ring-[#EA6C11]/20 ${
                      errors.subject
                        ? "border-[#C43E2F]"
                        : "border-[#C6C6C6] focus:border-[#EA6C11]"
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 text-[12px] text-[#B9382C]"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#5D5F5F] mb-2"
                  >
                    Message <span className="text-[#C85A1E]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    value={values.message}
                    onChange={handleChange("message")}
                    placeholder="Share a bit about the role, project, or idea you'd like to discuss..."
                    className={`w-full px-4 py-3 rounded-lg bg-[#FAF9F5] border text-[14px] text-[#111211] placeholder:text-[#9A988F] resize-y min-h-[130px] transition-colors focus:outline-none focus:ring-2 focus:ring-[#EA6C11]/20 ${
                      errors.message
                        ? "border-[#C43E2F]"
                        : "border-[#C6C6C6] focus:border-[#EA6C11]"
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-[12px] text-[#B9382C]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Live Status Banner */}
                {feedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-start gap-3 px-4 py-3 rounded-lg border text-[13px] leading-relaxed ${
                      status === "success"
                        ? "bg-[#EFFAF2] border-[#B6E2C3] text-[#196537]"
                        : "bg-[#FEF2F0] border-[#F2C5BE] text-[#9B2F23]"
                    }`}
                  >
                    {status === "success" ? (
                      <Check className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-2">
                      <p>{feedback}</p>
                      {status === "error" && (
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-2 hover:text-[#141414]"
                        >
                          Open prefilled email in your mail client
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-md bg-[#141414] text-[#FAF9F5] text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors hover:bg-[#C85A1E] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>

                  <p className="text-[11.5px] text-[#686A65]">
                    {isEmailJsConfigured
                      ? "Delivered securely via EmailJS."
                      : "Prefer direct mail? Use the email link on the left."}
                  </p>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
