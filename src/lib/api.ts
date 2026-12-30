const API_BASE = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

export interface ServiceItem {
  id: number;
  category_id: number;
  name: string;
  slug: string;
  short_description: string;
  estimated_duration: string;
  starting_price_label: string;
  service_mode: string;
  is_active: boolean;
}

export interface ServiceCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon_name: string;
  display_order: number;
  services: ServiceItem[];
}

export interface TimeSlot {
  id: number;
  slot_date: string;
  start_time: string;
  end_time: string;
  is_available: boolean;
  remaining_spots: number;
}

export interface BookingCreatePayload {
  service_id: number;
  time_slot_id: number;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  customer_address?: string;
  device_details?: string;
  issue_description?: string;
  preferred_mode: "Workshop Visit" | "Onsite Visit";
  honeypot?: string;
}

export interface BookingConfirmation {
  booking_reference: string;
  service_name: string;
  slot_date: string;
  start_time: string;
  end_time: string;
  preferred_mode: string;
  status: string;
  customer_email_sent: boolean;
  owner_email_sent: boolean;
  message: string;
}

export interface ProductEnquiryPayload {
  product_name: string;
  category: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  quantity: number;
  message: string;
  honeypot?: string;
}

export interface ContactPayload {
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export interface EnquiryAck {
  id: number;
  status: string;
  owner_email_sent: boolean;
  message: string;
}

export interface ReviewItem {
  id: number;
  customer_name: string;
  service_type: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface ReviewSummary {
  average_rating: number;
  total_approved: number;
  reviews: ReviewItem[];
}

export interface ReviewCreatePayload {
  customer_name: string;
  customer_email?: string;
  service_type: string;
  rating: number;
  comment: string;
  honeypot?: string;
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    ...init,
  });

  if (!res.ok) {
    let detail = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (typeof data?.detail === "string") {
        detail = data.detail;
      } else if (Array.isArray(data?.detail) && data.detail[0]?.msg) {
        detail = data.detail[0].msg;
      }
    } catch {
      // keep fallback message
    }
    throw new ApiError(detail, res.status);
  }
  return res.json() as Promise<T>;
}

export const api = {
  getServices: () => request<ServiceCategory[]>("/api/services"),
  getSlots: (dateStr: string) => request<TimeSlot[]>(`/api/slots?date=${encodeURIComponent(dateStr)}`),
  createBooking: (payload: BookingCreatePayload) =>
    request<BookingConfirmation>("/api/bookings", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  submitEnquiry: (payload: ProductEnquiryPayload) =>
    request<EnquiryAck>("/api/enquiries", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  submitContact: (payload: ContactPayload) =>
    request<EnquiryAck>("/api/contact", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getReviews: () => request<ReviewSummary>("/api/reviews"),
  submitReview: (payload: ReviewCreatePayload) =>
    request<{ id: number; status: string; message: string }>("/api/reviews", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
