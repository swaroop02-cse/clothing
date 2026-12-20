"use client";

import React, { useState } from "react";
import { Calendar, Clock, CheckCircle2, AlertCircle, MessageCircle, Loader2 } from "lucide-react";
import { APPOINTMENT_SERVICES, buildWhatsAppUrl } from "@/lib/constants";

interface AppointmentFormProps {
  defaultService?: string;
}

const TIME_SLOTS = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
];

export default function AppointmentForm({ defaultService }: AppointmentFormProps) {
  const todayStr = new Date().toISOString().split("T")[0];

  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [service, setService] = useState(
    defaultService && APPOINTMENT_SERVICES.includes(defaultService as (typeof APPOINTMENT_SERVICES)[number])
      ? defaultService
      : APPOINTMENT_SERVICES[0]
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("11:00 AM");
  const [requirements, setRequirements] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    id: number;
    customer_name: string;
    service: string;
    preferred_date: string;
    preferred_time: string;
  } | null>(null);

  const validate = (): string | null => {
    if (customerName.trim().length < 2) {
      return "Please enter your full name (at least 2 characters).";
    }
    const digits = mobile.replace(/\D/g, "");
    if (!/^(\+?91)?[6-9]\d{9}$/.test(digits) && digits.length !== 10) {
      return "Please enter a valid 10-digit Indian mobile number.";
    }
    if (!service.trim()) {
      return "Please select the service you are interested in.";
    }
    if (!preferredDate) {
      return "Please choose a preferred appointment date.";
    }
    if (preferredDate < todayStr) {
      return "Preferred date cannot be in the past.";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName.trim(),
          mobile: mobile.trim(),
          service,
          preferred_date: preferredDate,
          preferred_time: preferredTime,
          requirements: requirements.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit your appointment request.");
      }

      setSubmittedData(data.appointment);
      setCustomerName("");
      setMobile("");
      setRequirements("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please use the WhatsApp button below to send your request directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    `Hello Vaishakhi Boutique! I would like to request an appointment.\nName: ${
      submittedData?.customer_name || customerName || "Customer"
    }\nService: ${submittedData?.service || service}\nDate: ${
      submittedData?.preferred_date || preferredDate || "Flexible"
    }\nTime: ${submittedData?.preferred_time || preferredTime}${
      requirements ? `\nNotes: ${requirements}` : ""
    }`
  );

  if (submittedData) {
    return (
      <div className="bg-[#FFFDF9] border border-[#C8A96B] p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-[#C8A96B] shrink-0 mt-0.5" />
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#C8A96B] font-medium">
              Request Received • Status: Pending Approval
            </p>
            <h3 className="font-serif text-2xl text-[#1A1A1A] mt-1">
              Thank you, {submittedData.customer_name}
            </h3>
            <p className="text-sm text-[#77716D] mt-2 leading-relaxed">
              Your appointment request (#{submittedData.id}) for{" "}
              <strong className="text-[#1A1A1A]">{submittedData.service}</strong> on{" "}
              <strong className="text-[#1A1A1A]">{submittedData.preferred_date}</strong> at{" "}
              <strong className="text-[#1A1A1A]">{submittedData.preferred_time}</strong> has been
              logged and remains <strong>pending</strong> until confirmed by Vaishakhi Boutique.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] px-5 py-3 text-xs tracking-[0.14em] uppercase font-medium transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            Share Confirmation on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmittedData(null)}
            className="border border-[#EAE1D7] text-[#1A1A1A] hover:border-[#C8A96B] px-5 py-3 text-xs tracking-[0.14em] uppercase font-medium transition-colors"
          >
            Book Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 sm:p-8 space-y-5 shadow-sm"
    >
      <div className="border-b border-[#F5EFE7] pb-4">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#C8A96B] font-medium">
          Personal Consultation
        </p>
        <h3 className="font-serif text-2xl text-[#1A1A1A] mt-1">
          Request Your Boutique Appointment
        </h3>
        <p className="text-xs text-[#77716D] mt-1">
          All appointment requests remain pending until confirmed by our team.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 bg-[#B76E79]/10 border border-[#B76E79]/40 p-3.5 text-xs text-[#1A1A1A]"
        >
          <AlertCircle className="h-4 w-4 text-[#B76E79] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p>{errorMsg}</p>
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline text-[#B76E79] font-medium"
            >
              Or send your enquiry via WhatsApp
            </a>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="appt-name"
            className="block text-xs tracking-[0.12em] uppercase text-[#1A1A1A] mb-1.5"
          >
            Customer Name *
          </label>
          <input
            id="appt-name"
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your full name"
            className="w-full bg-[#FFFDF9] border border-[#EAE1D7] focus:border-[#C8A96B] focus:outline-none px-3.5 py-2.5 text-sm text-[#1A1A1A]"
          />
        </div>

        <div>
          <label
            htmlFor="appt-mobile"
            className="block text-xs tracking-[0.12em] uppercase text-[#1A1A1A] mb-1.5"
          >
            Mobile Number *
          </label>
          <input
            id="appt-mobile"
            type="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="10-digit mobile number"
            className="w-full bg-[#FFFDF9] border border-[#EAE1D7] focus:border-[#C8A96B] focus:outline-none px-3.5 py-2.5 text-sm text-[#1A1A1A]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="appt-service"
          className="block text-xs tracking-[0.12em] uppercase text-[#1A1A1A] mb-1.5"
        >
          Interested Service *
        </label>
        <select
          id="appt-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full bg-[#FFFDF9] border border-[#EAE1D7] focus:border-[#C8A96B] focus:outline-none px-3.5 py-2.5 text-sm text-[#1A1A1A]"
        >
          {APPOINTMENT_SERVICES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="appt-date"
            className="block text-xs tracking-[0.12em] uppercase text-[#1A1A1A] mb-1.5"
          >
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#C8A96B]" />
              Preferred Date *
            </span>
          </label>
          <input
            id="appt-date"
            type="date"
            required
            min={todayStr}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full bg-[#FFFDF9] border border-[#EAE1D7] focus:border-[#C8A96B] focus:outline-none px-3.5 py-2.5 text-sm text-[#1A1A1A]"
          />
        </div>

        <div>
          <label
            htmlFor="appt-time"
            className="block text-xs tracking-[0.12em] uppercase text-[#1A1A1A] mb-1.5"
          >
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#C8A96B]" />
              Preferred Time *
            </span>
          </label>
          <select
            id="appt-time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full bg-[#FFFDF9] border border-[#EAE1D7] focus:border-[#C8A96B] focus:outline-none px-3.5 py-2.5 text-sm text-[#1A1A1A]"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="appt-notes"
          className="block text-xs tracking-[0.12em] uppercase text-[#1A1A1A] mb-1.5"
        >
          Additional Requirements
        </label>
        <textarea
          id="appt-notes"
          rows={3}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Occasion date, fabric details, blouse model preferences, or measurements note..."
          className="w-full bg-[#FFFDF9] border border-[#EAE1D7] focus:border-[#C8A96B] focus:outline-none px-3.5 py-2.5 text-sm text-[#1A1A1A]"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] disabled:opacity-60 py-3.5 px-6 text-xs tracking-[0.16em] uppercase font-medium transition-colors"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitting ? "Submitting Request..." : "Request Appointment"}
        </button>

        <a
          href={whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-[#EAE1D7] bg-[#F5EFE7] text-[#1A1A1A] hover:border-[#C8A96B] py-3.5 px-5 text-xs tracking-[0.14em] uppercase font-medium transition-colors"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" />
          Book via WhatsApp
        </a>
      </div>
    </form>
  );
}
