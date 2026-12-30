import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ProductItem } from "@/data/products";
import { api, ApiError } from "@/lib/api";

interface ProductEnquiryDialogProps {
  product: ProductItem | null;
  onClose: () => void;
}

export function ProductEnquiryDialog({ product, onClose }: ProductEnquiryDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product) {
      setMessage(`I would like availability and installation/product details for ${product.name}.`);
      setError(null);
      setSuccessMsg(null);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

  const handleClose = () => {
    dialogRef.current?.close();
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!product) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await api.submitEnquiry({
        product_name: product.name,
        category: product.category,
        customer_name: customerName,
        customer_phone: customerPhone,
        customer_email: customerEmail || undefined,
        quantity,
        message,
        honeypot: honeypot || undefined,
      });
      setSuccessMsg(res.message);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setQuantity(1);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to submit enquiry right now.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const r = dialog.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        ) {
          handleClose();
        }
      }}
      className="m-auto w-[min(94vw,34rem)] rounded-2xl border border-slate-200 bg-white p-0 text-[#081A34] shadow-2xl"
    >
      {product && (
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#0875C9]">
                {product.category}
              </p>
              <h1 id={titleId} className="mt-1 text-xl font-bold text-[#081A34]">
                Enquire: {product.name}
              </h1>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close enquiry dialog"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#081A34]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {successMsg ? (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <h2 className="font-bold">Enquiry Sent Successfully</h2>
                  <p className="mt-1 text-sm">{successMsg}</p>
                  <div className="mt-4">
                    <Button variant="secondary" onClick={handleClose}>
                      Back to Products
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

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
                <Label htmlFor="enq-name">
                  Full Name <span aria-hidden="true">*</span>
                </Label>
                <Input
                  id="enq-name"
                  name="customer_name"
                  required
                  minLength={2}
                  autoComplete="name"
                  autoFocus
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="enq-phone">
                    Mobile Number <span aria-hidden="true">*</span>
                  </Label>
                  <Input
                    id="enq-phone"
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
                <div>
                  <Label htmlFor="enq-qty">Quantity</Label>
                  <Input
                    id="enq-qty"
                    name="quantity"
                    type="number"
                    min={1}
                    max={500}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="enq-email">Email Address (Optional)</Label>
                <Input
                  id="enq-email"
                  name="customer_email"
                  type="email"
                  autoComplete="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <Label htmlFor="enq-msg">
                  Requirement Details <span aria-hidden="true">*</span>
                </Label>
                <Textarea
                  id="enq-msg"
                  name="message"
                  required
                  minLength={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <Button variant="outline" onClick={handleClose}>
                  Cancel
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {submitting ? "Sending..." : "Submit Enquiry"}
                </Button>
              </div>
            </form>
          )}
        </div>
      )}
    </dialog>
  );
}
