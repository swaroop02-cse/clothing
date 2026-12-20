"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";

export default function ContactForm() {
  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccess(false);

    if (customerName.trim().length < 2) {
      setErrorMsg("Please enter your name.");
      return;
    }
    const digits = mobile.replace(/\D/g, "");
    if (digits.length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (message.trim().length < 5) {
      setErrorMsg("Please enter your enquiry message.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName.trim(),
          mobile: mobile.trim(),
          email: email.trim(),
          subject: subject.trim() || "General Boutique Enquiry",
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send enquiry.");
      }
      setSuccess(true);
      setCustomerName("");
      setMobile("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not submit enquiry. Please try WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 sm:p-8 space-y-4"
    >
      <div className="border-b border-[#F5EFE7] pb-3">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#C8A96B] font-medium">
          Direct Message
        </p>
        <h3 className="font-serif text-2xl text-[#1A1A1A] mt-1">
          Send an Enquiry
        </h3>
      </div>

      {success && (
        <div className="flex items-start gap-2.5 bg-[#F5EFE7] border border-[#C8A96B] p-3.5 text-xs text-[#1A1A1A]">
          <CheckCircle2 className="h-4 w-4 text-[#C8A96B] shrink-0 mt-0.5" />
          <p>
            Thank you! Your enquiry has been saved for our team in Akkayyapalem. We will get back to you shortly.
          </p>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 bg-[#B76E79]/10 border border-[#B76E79]/40 p-3.5 text-xs text-[#1A1A1A]"
        >
          <AlertCircle className="h-4 w-4 text-[#B76E79] shrink-0 mt-0.5" />
          <p>{errorMsg}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-name" className="block text-xs uppercase tracking-[0.12em] mb-1.5">
            Name *
          </label>
          <input
            id="enq-name"
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your name"
            className="w-full border border-[#EAE1D7] focus:border-[#C8A96B] focus:outline-none px-3.5 py-2.5 text-sm bg-[#FFFDF9]"
          />
        </div>
        <div>
          <label htmlFor="enq-mobile" className="block text-xs uppercase tracking-[0.12em] mb-1.5">
            Mobile *
          </label>
          <input
            id="enq-mobile"
            type="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="10-digit mobile"
            className="w-full border border-[#EAE1D7] focus:border-[#C8A96B] focus:outline-none px-3.5 py-2.5 text-sm bg-[#FFFDF9]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-email" className="block text-xs uppercase tracking-[0.12em] mb-1.5">
            Email (Optional)
          </label>
          <input
            id="enq-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full border border-[#EAE1D7] focus:border-[#C8A96B] focus:outline-none px-3.5 py-2.5 text-sm bg-[#FFFDF9]"
          />
        </div>
        <div>
          <label htmlFor="enq-subject" className="block text-xs uppercase tracking-[0.12em] mb-1.5">
            Topic
          </label>
          <input
            id="enq-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., Bridal Maggam Blouse"
            className="w-full border border-[#EAE1D7] focus:border-[#C8A96B] focus:outline-none px-3.5 py-2.5 text-sm bg-[#FFFDF9]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="enq-message" className="block text-xs uppercase tracking-[0.12em] mb-1.5">
          Message *
        </label>
        <textarea
          id="enq-message"
          rows={3}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your outfit or stitching requirement..."
          className="w-full border border-[#EAE1D7] focus:border-[#C8A96B] focus:outline-none px-3.5 py-2.5 text-sm bg-[#FFFDF9]"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] disabled:opacity-60 py-3 px-5 text-xs tracking-[0.16em] uppercase font-medium transition-colors"
        >
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
          {submitting ? "Sending..." : "Send Enquiry"}
        </button>

        <a
          href={buildWhatsAppUrl("Hello Vaishakhi Boutique, I have an enquiry.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-[#EAE1D7] bg-[#F5EFE7] text-[#1A1A1A] hover:border-[#C8A96B] py-3 px-4 text-xs tracking-[0.14em] uppercase font-medium transition-colors"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" />
          WhatsApp
        </a>
      </div>
    </form>
  );
}
