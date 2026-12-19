export type Booking = {
  id: string;
  eventId: string;
  eventTitle: string;
  banner: string;
  tier: string;
  quantity: number;
  total: number;
  date: string;
  createdAt: string;
  attendee: { name: string; email: string };
  paymentMethod: "Card" | "eSewa" | "Khalti";
  paymentReference?: string;
  paymentStatus: "Paid";
  status: "Confirmed";
};

const KEY = "eventsansar.bookings";

export function loadBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(KEY) ?? "[]") as Booking[];
  } catch {
    return [];
  }
}

export function saveBooking(booking: Booking) {
  if (typeof window === "undefined") return;
  const all = [booking, ...loadBookings()];
  window.localStorage.setItem(KEY, JSON.stringify(all));
}

export function getBooking(id: string) {
  return loadBookings().find((b) => b.id === id);
}

export function newBookingId() {
  return `EVT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}