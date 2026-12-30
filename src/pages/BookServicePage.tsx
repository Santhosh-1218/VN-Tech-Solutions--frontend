import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Home,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";
import {
  api,
  ApiError,
  type BookingConfirmation,
  type ServiceCategory,
  type TimeSlot,
} from "@/lib/api";

function getLocalIsoDate(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatTime12h(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(":");
  const h = Number(hStr);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr} ${suffix}`;
}

function buildQuickDates(count = 7) {
  const list: { iso: string; top: string; dayNum: string; sub: string }[] = [];
  for (let i = 0; i < count; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const iso = getLocalIsoDate(i);
    const dayNum = String(d.getDate());
    const month = d.toLocaleDateString("en-IN", { month: "short" });
    const weekday = d.toLocaleDateString("en-IN", { weekday: "short" });
    const top = i === 0 ? "Today" : i === 1 ? "Tomorrow" : weekday;
    list.push({ iso, top, dayNum, sub: month });
  }
  return list;
}

export function BookServicePage() {
  const [searchParams] = useSearchParams();
  const preselectedServiceId = Number(searchParams.get("serviceId") || 0);

  const [step, setStep] = useState<1 | 2>(1);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [loadingServices, setLoadingServices] = useState(true);

  const [selectedServiceId, setSelectedServiceId] = useState<number>(preselectedServiceId || 0);
  const [selectedDate, setSelectedDate] = useState<string>(getLocalIsoDate(0));
  const [showCustomDate, setShowCustomDate] = useState(false);
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedSlotId, setSelectedSlotId] = useState<number | null>(null);

  const [preferredMode, setPreferredMode] = useState<"Workshop Visit" | "Onsite Visit">(
    "Workshop Visit"
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [issueDescription, setIssueDescription] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  const quickDates = useMemo(() => buildQuickDates(7), []);
  const allServices = useMemo(() => categories.flatMap((c) => c.services), [categories]);

  const selectedService = useMemo(
    () => allServices.find((s) => s.id === selectedServiceId) || null,
    [allServices, selectedServiceId]
  );

  const selectedSlot = useMemo(
    () => slots.find((s) => s.id === selectedSlotId) || null,
    [slots, selectedSlotId]
  );

  useEffect(() => {
    api
      .getServices()
      .then((data) => {
        setCategories(data);
        const flat = data.flatMap((c) => c.services);
        if (preselectedServiceId && flat.some((s) => s.id === preselectedServiceId)) {
          setSelectedServiceId(preselectedServiceId);
        } else if (flat.length > 0 && !selectedServiceId) {
          setSelectedServiceId(flat[0].id);
        }
      })
      .catch((err) => {
        setError(err instanceof ApiError ? err.message : "Failed to load service list.");
      })
      .finally(() => setLoadingServices(false));
  }, [preselectedServiceId]);

  const fetchSlots = useCallback((dateStr: string) => {
    if (!dateStr) return;
    setLoadingSlots(true);
    setSelectedSlotId(null);
    api
      .getSlots(dateStr)
      .then((data) => setSlots(data))
      .catch((err) => {
        setSlots([]);
        setError(err instanceof ApiError ? err.message : "Unable to load available time slots.");
      })
      .finally(() => setLoadingSlots(false));
  }, []);

  useEffect(() => {
    fetchSlots(selectedDate);
  }, [selectedDate, fetchSlots]);

  const handleContinueToDetails = () => {
    setError(null);
    if (!selectedServiceId) {
      setError("Please select a service.");
      return;
    }
    if (!selectedSlotId) {
      setError("Please tap an available time slot.");
      return;
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!selectedServiceId || !selectedSlotId) {
      setStep(1);
      setError("Please choose a service and time slot first.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await api.createBooking({
        service_id: selectedServiceId,
        time_slot_id: selectedSlotId,
        customer_name: customerName,
        customer_phone: customerPhone,
        customer_email: customerEmail,
        customer_address:
          preferredMode === "Onsite Visit" ? customerAddress : customerAddress || undefined,
        issue_description: issueDescription || undefined,
        preferred_mode: preferredMode,
        honeypot: honeypot || undefined,
      });
      setConfirmation(result);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setError(err.message);
        setStep(1);
        fetchSlots(selectedDate);
      } else {
        setError(err instanceof ApiError ? err.message : "Booking failed. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
        <Card className="overflow-hidden border-emerald-200 shadow-lg">
          <div className="bg-[#081A34] px-5 py-6 text-white sm:px-8 sm:py-8">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-8 w-8 shrink-0 text-[#FFC738]" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#FFC738]">
                  Appointment Confirmed
                </p>
                <h1 className="text-xl font-extrabold sm:text-2xl">Booking Saved Successfully</h1>
              </div>
            </div>

            <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5">
              <span className="text-xs font-medium text-slate-300">Reference ID:</span>
              <span className="whitespace-nowrap font-mono text-base font-extrabold tracking-wide text-[#FFC738] sm:text-lg">
                {confirmation.booking_reference}
              </span>
            </div>
          </div>

          <CardContent className="space-y-5 p-5 sm:p-8">
            <p className="text-sm text-slate-700">{confirmation.message}</p>

            <dl className="grid grid-cols-1 gap-3.5 rounded-xl border border-slate-200 bg-[#F6F9FC] p-4 sm:grid-cols-2 sm:p-5">
              <div>
                <dt className="text-[11px] font-bold uppercase text-slate-500">Service</dt>
                <dd className="mt-0.5 text-sm font-bold text-[#081A34]">
                  {confirmation.service_name}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase text-slate-500">Visit Mode</dt>
                <dd className="mt-0.5 text-sm font-bold text-[#081A34]">
                  {confirmation.preferred_mode}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase text-slate-500">Date</dt>
                <dd className="mt-0.5 text-sm font-bold text-[#081A34]">
                  {confirmation.slot_date}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase text-slate-500">Time Slot</dt>
                <dd className="mt-0.5 text-sm font-bold text-[#0875C9]">
                  {formatTime12h(confirmation.start_time)} – {formatTime12h(confirmation.end_time)}
                </dd>
              </div>
            </dl>

            <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 text-xs text-slate-600">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0875C9]" aria-hidden="true" />
              {confirmation.customer_email_sent ? (
                <span>Confirmation email sent to your inbox and to {BUSINESS.proprietor}.</span>
              ) : (
                <span>
                  Please save or screenshot your reference{" "}
                  <strong className="whitespace-nowrap">{confirmation.booking_reference}</strong>.
                </span>
              )}
            </div>

            <div className="grid gap-2.5 pt-1 sm:flex sm:flex-wrap">
              <a
                href={getWhatsAppUrl(
                  `Hello VN Tech Solutions, I booked ${confirmation.booking_reference} (${confirmation.service_name}) on ${confirmation.slot_date} at ${formatTime12h(confirmation.start_time)}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send Details on WhatsApp
              </a>
              <a
                href={`tel:+91${BUSINESS.primaryPhone}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#FFC738] px-5 text-sm font-bold text-[#081A34] hover:bg-[#E0A81E]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {BUSINESS.primaryPhone}
              </a>
              <Button
                variant="outline"
                className="w-full sm:w-auto"
                onClick={() => {
                  setConfirmation(null);
                  setIssueDescription("");
                  setStep(1);
                  fetchSlots(selectedDate);
                }}
              >
                Book Another Slot
              </Button>
              <Link
                to="/"
                className="inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold text-[#0875C9] hover:underline"
              >
                Back to Home
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
      {/* Compact Header & Stepper */}
      <div className="rounded-2xl bg-[#081A34] px-5 py-6 text-white sm:px-8 sm:py-8">
        <Badge tone="gold">Quick Booking &bull; No Login</Badge>
        <h1 className="mt-2.5 text-2xl font-extrabold sm:text-3xl">Book Service Appointment</h1>
        <p className="mt-1 text-xs text-slate-300 sm:text-sm">
          Reserve your slot in 2 quick steps with instant confirmation.
        </p>

        <nav aria-label="Booking progress" className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setStep(1)}
            aria-current={step === 1 ? "step" : undefined}
            className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition-colors sm:text-sm cursor-pointer ${
              step === 1
                ? "bg-[#0875C9] text-white ring-2 ring-[#FFC738]"
                : "bg-white/10 text-slate-200 hover:bg-white/15"
            }`}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFC738] text-xs font-extrabold text-[#081A34]">
              1
            </span>
            <span className="truncate">Service &amp; Time</span>
          </button>

          <button
            type="button"
            disabled={!selectedSlotId}
            onClick={() => selectedSlotId && setStep(2)}
            aria-current={step === 2 ? "step" : undefined}
            className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition-colors sm:text-sm ${
              step === 2
                ? "bg-[#0875C9] text-white ring-2 ring-[#FFC738] cursor-pointer"
                : selectedSlotId
                ? "bg-white/10 text-slate-200 hover:bg-white/15 cursor-pointer"
                : "bg-white/5 text-slate-400 cursor-not-allowed"
            }`}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-extrabold text-white">
              2
            </span>
            <span className="truncate">Your Details</span>
          </button>
        </nav>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {/* STEP 1: Service + Date + Time Slot */}
      {step === 1 && (
        <div className="mt-5 space-y-5">
          {/* Service Picker */}
          <Card>
            <CardContent className="p-5 sm:p-6">
              <Label htmlFor="booking-service" className="text-base font-extrabold">
                1. What do you need help with?
              </Label>
              {loadingServices ? (
                <div className="mt-2 h-12 animate-pulse rounded-xl bg-slate-100" />
              ) : (
                <>
                  <select
                    id="booking-service"
                    name="service_id"
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(Number(e.target.value))}
                    className="mt-1 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#081A34] sm:text-base"
                  >
                    {categories.map((cat) => (
                      <optgroup key={cat.id} label={cat.name}>
                        {cat.services.map((srv) => (
                          <option key={srv.id} value={srv.id}>
                            {srv.name}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  {selectedService && (
                    <p className="mt-2 text-xs text-slate-600">
                      <span className="font-semibold text-[#0875C9]">
                        {selectedService.service_mode}
                      </span>{" "}
                      &bull; Est. {selectedService.estimated_duration}
                    </p>
                  )}
                </>
              )}
            </CardContent>
          </Card>

          {/* Date Quick Picker + Slots */}
          <Card>
            <CardContent className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-[#081A34]">2. Pick Date &amp; Time</h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCustomDate((prev) => !prev)}
                    className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-[#0875C9] hover:bg-slate-50 cursor-pointer"
                  >
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    Other Date
                  </button>
                  <button
                    type="button"
                    onClick={() => fetchSlots(selectedDate)}
                    disabled={loadingSlots}
                    aria-label="Refresh available time slots"
                    className="inline-flex min-h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    <RefreshCw
                      className={`h-4 w-4 ${loadingSlots ? "animate-spin" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              {/* Horizontal Mobile-Friendly Date Strip */}
              <div className="mt-3 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Quick date selector">
                {quickDates.map((d) => {
                  const active = selectedDate === d.iso;
                  return (
                    <button
                      key={d.iso}
                      type="button"
                      onClick={() => setSelectedDate(d.iso)}
                      aria-pressed={active}
                      className={`flex min-w-[4.5rem] shrink-0 flex-col items-center rounded-xl border px-3 py-2.5 text-center transition-colors cursor-pointer ${
                        active
                          ? "border-[#0875C9] bg-[#0875C9] text-white shadow-sm"
                          : "border-slate-200 bg-[#F6F9FC] text-[#081A34] hover:border-[#0875C9]/50"
                      }`}
                    >
                      <span className="text-[10px] font-bold uppercase opacity-85">{d.top}</span>
                      <span className="text-lg font-extrabold leading-tight">{d.dayNum}</span>
                      <span className="text-[11px] opacity-85">{d.sub}</span>
                    </button>
                  );
                })}
              </div>

              {showCustomDate && (
                <div className="mt-3">
                  <Label htmlFor="booking-date" className="text-xs">
                    Select Another Date
                  </Label>
                  <Input
                    id="booking-date"
                    type="date"
                    min={getLocalIsoDate(0)}
                    max={getLocalIsoDate(60)}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </div>
              )}

              {/* Time Slots */}
              <div className="mt-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Available Slots for {selectedDate}
                </p>
                {loadingSlots ? (
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {[1, 2, 3, 4].map((n) => (
                      <div key={n} className="h-14 animate-pulse rounded-xl bg-slate-100" />
                    ))}
                  </div>
                ) : slots.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-300 bg-[#F6F9FC] p-4 text-center text-sm text-slate-600">
                    No slots open on this date (Sundays are closed by default). Please tap another
                    date above or call{" "}
                    <a href={`tel:+91${BUSINESS.primaryPhone}`} className="font-bold text-[#0875C9]">
                      {BUSINESS.primaryPhone}
                    </a>
                    .
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {slots.map((slot) => {
                      const isSelected = selectedSlotId === slot.id;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          disabled={!slot.is_available}
                          aria-pressed={isSelected}
                          onClick={() => setSelectedSlotId(slot.id)}
                          className={`flex min-h-14 flex-col items-center justify-center rounded-xl border px-2 py-2 text-center transition-all ${
                            !slot.is_available
                              ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 line-through"
                              : isSelected
                              ? "cursor-pointer border-[#0875C9] bg-[#0875C9] text-white shadow-md ring-2 ring-[#FFC738]"
                              : "cursor-pointer border-slate-300 bg-white text-[#081A34] hover:border-[#0875C9]"
                          }`}
                        >
                          <span className="inline-flex items-center gap-1 text-sm font-bold">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {formatTime12h(slot.start_time)}
                          </span>
                          <span className="text-[11px] opacity-85">
                            {slot.is_available ? `to ${formatTime12h(slot.end_time)}` : "Booked"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="mt-6">
                <Button
                  size="lg"
                  variant="gold"
                  className="w-full"
                  onClick={handleContinueToDetails}
                >
                  Continue to Your Details
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* STEP 2: Minimal Customer Details */}
      {step === 2 && (
        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          {/* Selected Summary Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0875C9]/25 bg-white px-4 py-3.5 shadow-sm">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#081A34]">
                {selectedService?.name}
              </p>
              <p className="text-xs font-semibold text-[#0875C9]">
                {selectedDate} &bull;{" "}
                {selectedSlot
                  ? `${formatTime12h(selectedSlot.start_time)} – ${formatTime12h(selectedSlot.end_time)}`
                  : ""}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-bold text-[#081A34] hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Change
            </button>
          </div>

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

          <Card>
            <CardContent className="space-y-4 p-5 sm:p-6">
              {/* Service Mode Toggle */}
              <fieldset>
                <legend className="mb-2 text-sm font-bold text-[#081A34]">
                  Where should we service?
                </legend>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    aria-pressed={preferredMode === "Workshop Visit"}
                    onClick={() => setPreferredMode("Workshop Visit")}
                    className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-bold sm:text-sm cursor-pointer ${
                      preferredMode === "Workshop Visit"
                        ? "border-[#0875C9] bg-[#0875C9] text-white shadow-sm"
                        : "border-slate-300 bg-white text-[#081A34]"
                    }`}
                  >
                    <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Shop Visit
                  </button>
                  <button
                    type="button"
                    aria-pressed={preferredMode === "Onsite Visit"}
                    onClick={() => setPreferredMode("Onsite Visit")}
                    className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-bold sm:text-sm cursor-pointer ${
                      preferredMode === "Onsite Visit"
                        ? "border-[#0875C9] bg-[#0875C9] text-white shadow-sm"
                        : "border-slate-300 bg-white text-[#081A34]"
                    }`}
                  >
                    <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Onsite Visit
                  </button>
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="cust-name">
                    Your Name <span aria-hidden="true">*</span>
                  </Label>
                  <Input
                    id="cust-name"
                    name="customer_name"
                    required
                    minLength={2}
                    autoComplete="name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full name"
                  />
                </div>

                <div>
                  <Label htmlFor="cust-phone">
                    Mobile Number <span aria-hidden="true">*</span>
                  </Label>
                  <Input
                    id="cust-phone"
                    name="customer_phone"
                    type="tel"
                    inputMode="tel"
                    required
                    pattern="(?:\+?91[\s\-]?)?[6-9]\d{9}"
                    autoComplete="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="10-digit mobile"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="cust-email">
                  Email (for booking confirmation) <span aria-hidden="true">*</span>
                </Label>
                <Input
                  id="cust-email"
                  name="customer_email"
                  type="email"
                  required
                  autoComplete="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>

              {preferredMode === "Onsite Visit" && (
                <div>
                  <Label htmlFor="cust-address">
                    Visit Address / Landmark <span aria-hidden="true">*</span>
                  </Label>
                  <Input
                    id="cust-address"
                    name="customer_address"
                    required
                    minLength={4}
                    autoComplete="street-address"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="Door no, street, Penamaluru / area"
                  />
                </div>
              )}

              <div>
                <Label htmlFor="issue-desc">Device or Problem Note (Optional)</Label>
                <Textarea
                  id="issue-desc"
                  name="issue_description"
                  value={issueDescription}
                  onChange={(e) => setIssueDescription(e.target.value)}
                  placeholder="e.g. HP laptop slow / 4CH CCTV no display"
                  className="min-h-20"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={() => setStep(1)}
                >
                  Back to Slots
                </Button>
                <Button
                  type="submit"
                  size="lg"
                  variant="gold"
                  disabled={submitting}
                  className="w-full sm:w-auto"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {submitting ? "Confirming..." : "Confirm Booking"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      )}
    </div>
  );
}
