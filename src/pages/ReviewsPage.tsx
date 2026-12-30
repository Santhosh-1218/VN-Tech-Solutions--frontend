import { FormEvent, useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, MessageSquareQuote, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { api, ApiError, type ReviewSummary } from "@/lib/api";

const SERVICE_OPTIONS = [
  "CCTV Installation & Maintenance",
  "Laptop Hardware & Screen Repair",
  "Desktop PC & SSD/RAM Upgrade",
  "Printer Servicing & Toner Refill",
  "Wi-Fi & Office Networking",
  "Product Sales & Consultation",
];

export function ReviewsPage() {
  const [summary, setSummary] = useState<ReviewSummary | null>(null);
  const [loading, setLoading] = useState(true);

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [serviceType, setServiceType] = useState(SERVICE_OPTIONS[0]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    api
      .getReviews()
      .then((data) => setSummary(data))
      .catch(() => setSummary({ average_rating: 0, total_approved: 0, reviews: [] }))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);
    try {
      const res = await api.submitReview({
        customer_name: customerName,
        customer_email: customerEmail || undefined,
        service_type: serviceType,
        rating,
        comment,
        honeypot: honeypot || undefined,
      });
      setSuccessMsg(res.message);
      setCustomerName("");
      setCustomerEmail("");
      setComment("");
      setRating(5);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not submit review.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl bg-[#081A34] px-6 py-10 text-white sm:px-10">
        <Badge tone="gold">Verified &amp; Moderated Feedback</Badge>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">Customer Ratings &amp; Reviews</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
          Every review published here is submitted by real customers and approved through moderation.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Approved Reviews List */}
        <div className="space-y-6 lg:col-span-7">
          {summary && summary.total_approved > 0 && (
            <Card className="bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Overall Rating
                  </p>
                  <div className="mt-1 flex items-center gap-3">
                    <span className="text-4xl font-extrabold text-[#081A34]">
                      {summary.average_rating.toFixed(1)}
                    </span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`h-5 w-5 ${
                            n <= Math.round(summary.average_rating)
                              ? "fill-[#FFC738] text-[#E0A81E]"
                              : "text-slate-300"
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <Badge tone="blue">{summary.total_approved} Published Review(s)</Badge>
              </div>
            </Card>
          )}

          {loading ? (
            <div className="space-y-4">
              {[1, 2].map((n) => (
                <div key={n} className="h-36 animate-pulse rounded-2xl bg-slate-200/70" />
              ))}
            </div>
          ) : summary && summary.reviews.length > 0 ? (
            <div className="space-y-4">
              {summary.reviews.map((rev) => (
                <Card key={rev.id}>
                  <CardContent className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h2 className="text-base font-bold text-[#081A34]">{rev.customer_name}</h2>
                        <p className="text-xs font-medium text-[#0875C9]">{rev.service_type}</p>
                      </div>
                      <div className="flex items-center gap-1" aria-label={`${rev.rating} out of 5 stars`}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`h-4 w-4 ${
                              n <= rev.rating
                                ? "fill-[#FFC738] text-[#E0A81E]"
                                : "text-slate-200"
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">{rev.comment}</p>
                    <p className="mt-3 text-xs text-slate-400">
                      {new Date(rev.created_at).toLocaleDateString("en-IN", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-dashed p-8 text-center">
              <MessageSquareQuote className="mx-auto h-10 w-10 text-[#0875C9]" aria-hidden="true" />
              <h2 className="mt-3 text-lg font-bold text-[#081A34]">
                No Published Reviews Yet
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                We never display fabricated testimonials. Once customers submit reviews and they pass
                moderation, they will appear here.
              </p>
            </Card>
          )}
        </div>

        {/* Submit a Review Form */}
        <div className="lg:col-span-5">
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <h2 className="text-xl font-extrabold text-[#081A34]">Leave a Review</h2>
              <p className="mt-1 text-xs text-slate-600">
                Your feedback helps local customers in Penamaluru &amp; Vijayawada. Reviews are
                moderated before appearing publicly.
              </p>

              {successMsg && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>{successMsg}</span>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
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

                <div>
                  <Label htmlFor="rev-name">
                    Your Name <span aria-hidden="true">*</span>
                  </Label>
                  <Input
                    id="rev-name"
                    name="customer_name"
                    required
                    minLength={2}
                    autoComplete="name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <Label htmlFor="rev-email">Email (Optional, kept private)</Label>
                  <Input
                    id="rev-email"
                    name="customer_email"
                    type="email"
                    autoComplete="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <Label htmlFor="rev-service">Service / Product Taken</Label>
                  <select
                    id="rev-service"
                    name="service_type"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full min-h-12 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-[#081A34]"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <fieldset>
                  <legend className="mb-1.5 text-sm font-semibold text-[#081A34]">
                    Star Rating <span aria-hidden="true">*</span>
                  </legend>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`Rate ${star} out of 5 stars`}
                        aria-pressed={rating === star}
                        className="rounded-lg p-1.5 transition-transform hover:scale-110 cursor-pointer"
                      >
                        <Star
                          className={`h-7 w-7 ${
                            star <= rating
                              ? "fill-[#FFC738] text-[#E0A81E]"
                              : "text-slate-300"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-sm font-bold text-[#081A34]">{rating}/5</span>
                  </div>
                </fieldset>

                <div>
                  <Label htmlFor="rev-comment">
                    Your Experience <span aria-hidden="true">*</span>
                  </Label>
                  <Textarea
                    id="rev-comment"
                    name="comment"
                    required
                    minLength={10}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share how our installation or repair service helped you..."
                  />
                </div>

                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {submitting ? "Submitting..." : "Submit Review for Moderation"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
