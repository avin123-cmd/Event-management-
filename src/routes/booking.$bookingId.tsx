import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { CalendarDays, CheckCircle2, Download, Mail, MapPin, Receipt, Ticket } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { formatDateLong, formatMoney, getEvent } from "@/data/events";
import { getBooking, type Booking } from "@/lib/bookings";

export const Route = createFileRoute("/booking/$bookingId")({
  head: () => ({
    meta: [
      { title: "Booking Confirmed — Your EventSansar Ticket" },
      { name: "description", content: "Your booking is confirmed. View your QR ticket and order summary." },
      { property: "og:title", content: "Booking Confirmed — EventSansar" },
      { property: "og:description", content: "Your QR ticket is ready." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: BookingSuccess,
});

function BookingSuccess() {
  const { bookingId } = Route.useParams();
  const [booking, setBooking] = useState<Booking | null | undefined>(undefined);

  useEffect(() => {
    setBooking(getBooking(bookingId) ?? null);
  }, [bookingId]);

  if (booking === undefined) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="mx-auto max-w-3xl px-4 py-16">
          <div className="h-64 animate-pulse rounded-2xl bg-muted" />
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="mx-auto max-w-xl px-4 py-24 text-center">
          <h1 className="text-2xl font-bold">Booking not found</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            This booking isn't stored on this device. Bookings in this demo are saved locally.
          </p>
          <Button asChild className="mt-6">
            <Link to="/events">Browse events</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const event = getEvent(booking.eventId);
  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
    `EVENTSANSAR|${booking.id}|${booking.eventTitle}|${booking.tier}|x${booking.quantity}`,
  )}`;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-success/10">
            <CheckCircle2 className="size-9 text-success" />
          </span>
          <h1 className="mt-5 text-3xl font-bold">Booking confirmed</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            We've emailed the ticket to {booking.attendee.email}. Show the QR code at the door.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-8 overflow-hidden rounded-3xl border border-border bg-card shadow-lift"
        >
          <div className="relative h-36">
            <img src={booking.banner} alt={booking.eventTitle} className="size-full object-cover" />
            <div className="absolute inset-0 gradient-hero opacity-70" />
            <div className="absolute bottom-4 left-6 right-6">
              <p className="text-xs uppercase tracking-wide text-primary-foreground/80">E-Ticket</p>
              <h2 className="line-clamp-1 text-xl font-bold text-primary-foreground">{booking.eventTitle}</h2>
            </div>
          </div>

          <div className="grid gap-6 p-6 sm:grid-cols-[1fr_auto]">
            <div className="space-y-4">
              <Detail label="Booking ID" value={booking.id} mono />
              <Detail label="Attendee" value={`${booking.attendee.name} · ${booking.attendee.email}`} />
              <Detail label="Ticket" value={`${booking.tier} × ${booking.quantity}`} />
              <Detail label="Amount paid" value={formatMoney(booking.total)} />
              <Detail
                label="Payment method"
                value={booking.paymentMethod === "Card" ? "Card" : booking.paymentMethod === "eSewa" ? "eSewa" : booking.paymentMethod === "Khalti" ? "Khalti" : "Card"}
              />
              {booking.paymentReference && <Detail label="Payment reference" value={booking.paymentReference} mono />}
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="size-4" /> {formatDateLong(booking.date)}
                </span>
                {event && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="size-4" /> {event.venue}, {event.city}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border p-4">
              <img src={qr} alt="Ticket QR code" width={160} height={160} className="rounded-lg" />
              <p className="text-[11px] text-muted-foreground">Scan at entry</p>
            </div>
          </div>

          {booking.paymentMethod !== "Card" && (
            <div className="mx-6 mb-2 rounded-xl border border-destructive/30 bg-destructive/5 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-destructive">
                <Receipt className="size-4" /> Receipt required the following day
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Submit/show your {booking.paymentMethod === "eSewa" ? "eSewa" : "Khalti"} receipt at the event venue
                the following day to verify this booking. Keep the receipt or a screenshot from your app.
              </p>
            </div>
          )}

          <Separator />

          <div className="flex flex-wrap gap-3 p-6">
            <Button
              className="gradient-brand text-primary-foreground hover:opacity-90"
              onClick={() => {
                if (typeof window !== "undefined") window.print();
              }}
            >
              <Download className="size-4" /> Download ticket
            </Button>
            <Button variant="outline" onClick={() => toast.success("Confirmation email re-sent (simulated)")}>
              <Mail className="size-4" /> Resend email
            </Button>
            <Button asChild variant="ghost">
              <Link to="/events">
                <Ticket className="size-4" /> Browse more events
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}

function Detail({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className={`text-sm font-semibold ${mono ? "font-mono" : ""}`}>{value}</p>
    </div>
  );
}