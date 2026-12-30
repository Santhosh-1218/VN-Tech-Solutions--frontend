import { FormEvent, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";
import { api, ApiError } from "@/lib/api";

export function ContactPage() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);
    try {
      const res = await api.submitContact({
        customer_name: customerName,
        customer_phone: customerPhone,
        customer_email: customerEmail || undefined,
        subject,
        message,
        honeypot: honeypot || undefined,
      });
      setSuccessMsg(res.message);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not send contact message.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl bg-[#081A34] px-6 py-10 text-white sm:px-10">
        <Badge tone="gold">Visit or Reach Out</Badge>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">Contact VN Tech Solutions</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
          Call, WhatsApp, visit our Penamaluru office, or send us an enquiry form below.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Direct Contact Details & Directions */}
        <div className="space-y-6 lg:col-span-5">
          <Card>
            <CardContent className="space-y-5 p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0875C9]">
                  Proprietor
                </p>
                <p className="mt-1 text-lg font-extrabold text-[#081A34]">{BUSINESS.proprietor}</p>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#0875C9]" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold text-[#081A34]">Office Address</h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{BUSINESS.address}</p>
                  <a
                    href={BUSINESS.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#0875C9] hover:underline"
                  >
                    Get Google Maps Directions
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#0875C9]" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold text-[#081A34]">Click to Call</h2>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <a
                      href={`tel:+91${BUSINESS.primaryPhone}`}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#FFC738] px-3.5 py-2 text-sm font-bold text-[#081A34] hover:bg-[#E0A81E]"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      {BUSINESS.primaryPhone}
                    </a>
                    <a
                      href={`tel:+91${BUSINESS.secondaryPhone}`}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-bold text-[#081A34] hover:bg-slate-50"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      {BUSINESS.secondaryPhone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-[#0875C9]" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold text-[#081A34]">Email</h2>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="mt-1 block break-all text-sm font-medium text-[#0875C9] hover:underline"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#0875C9]" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold text-[#081A34]">Business Hours</h2>
                  <p className="mt-1 text-sm text-slate-600">{BUSINESS.hours}</p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Chat Directly on WhatsApp ({BUSINESS.primaryPhone})
                </a>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <Card>
            <CardContent className="p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-[#081A34]">Send an Enquiry</h2>
              <p className="mt-1 text-sm text-slate-600">
                Have a question about CCTV packages, laptop parts, or printer repairs? Write to us.
              </p>

              {successMsg && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>{successMsg}</span>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <input
                  type="text"
                  name="website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="hidden"
                  autoComplete="off"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="contact-name">
                      Full Name <span aria-hidden="true">*</span>
                    </Label>
                    <Input
                      id="contact-name"
                      name="customer_name"
                      required
                      minLength={2}
                      autoComplete="name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact-phone">
                      Mobile Number <span aria-hidden="true">*</span>
                    </Label>
                    <Input
                      id="contact-phone"
                      name="customer_phone"
                      type="tel"
                      inputMode="tel"
                      required
                      pattern="(?:\+?91[\s\-]?)?[6-9]\d{9}"
                      autoComplete="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="contact-email">Email (Optional)</Label>
                    <Input
                      id="contact-email"
                      name="customer_email"
                      type="email"
                      autoComplete="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact-subject">
                      Subject <span aria-hidden="true">*</span>
                    </Label>
                    <Input
                      id="contact-subject"
                      name="subject"
                      required
                      minLength={3}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. 4CH CCTV Quote / Printer Repair"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="contact-message">
                    Message <span aria-hidden="true">*</span>
                  </Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you need help with..."
                  />
                </div>

                <Button type="submit" size="lg" disabled={submitting}>
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {submitting ? "Sending Message..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Office Map */}
      <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
          <h2 className="text-base font-bold text-[#081A34]">
            Location Map &mdash; Penamaluru Bus Stand, Vijayawada
          </h2>
          <a
            href={BUSINESS.mapsQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0875C9] hover:underline"
          >
            Open in Google Maps <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <iframe
          title="VN Tech Solutions Office Location in Penamaluru, Vijayawada"
          src={BUSINESS.mapsEmbedUrl}
          loading="lazy"
          className="h-80 w-full border-0"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
