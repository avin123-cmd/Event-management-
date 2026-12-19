import { Link } from "@tanstack/react-router";
import { CalendarDays, MapPin, Star, Users } from "lucide-react";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import {
  formatDate,
  formatMoney,
  getOrganizer,
  isUpcoming,
  minPrice,
  type EventItem,
} from "@/data/events";

export function EventCard({ event, index = 0 }: { event: EventItem; index?: number }) {
  const organizer = getOrganizer(event.organizerId);
  const price = event.entry === "free" ? "Free" : formatMoney(minPrice(event));

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: Math.min(index, 6) * 0.05 }}
    >
      <Link
        to="/events/$eventId"
        params={{ eventId: event.id }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={event.banner}
            alt={`${event.title} event banner`}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
            <div className="flex flex-col items-start gap-2">
              {isUpcoming(event) && (
                <span className="-rotate-2 rounded-md bg-red-600 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white shadow-lg ring-2 ring-white/20">
                  Upcoming
                </span>
              )}
              <Badge className="gradient-brand border-0 text-primary-foreground">
                {event.category}
              </Badge>
              {event.mode === "online" && <Badge variant="secondary">Online</Badge>}
            </div>
            {event.seatsLeft < 100 && (
              <Badge variant="secondary" className="bg-accent text-accent-foreground">
                Almost full
              </Badge>
            )}
          </div>
          <div className="absolute bottom-3 left-3 rounded-lg bg-card/90 px-2.5 py-1 text-xs font-semibold backdrop-blur">
            {formatDate(event.startDate)}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <h3 className="line-clamp-2 font-display text-base font-semibold transition-colors group-hover:text-primary">
            {event.title}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">by {organizer.name}</p>

          <div className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <p className="flex items-center gap-1.5">
              <MapPin className="size-3.5 shrink-0" /> {event.venue}, {event.city}
            </p>
            <p className="flex items-center gap-1.5">
              <CalendarDays className="size-3.5 shrink-0" /> {event.startTime} – {event.endTime}
            </p>
            <p className="flex items-center gap-1.5">
              <Users className="size-3.5 shrink-0" /> {event.seatsLeft.toLocaleString()} seats left
            </p>
          </div>

          <div className="mt-4 flex items-end justify-between border-t border-border pt-3">
            <div>
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">From</p>
              <p className="font-display text-lg font-bold text-primary">{price}</p>
            </div>
            <span className="flex items-center gap-1 text-sm font-medium">
              <Star className="size-4 fill-accent text-accent" />
              {event.rating}
              <span className="text-xs text-muted-foreground">({event.reviewCount})</span>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function EventCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
      <div className="aspect-[16/10] animate-pulse bg-muted" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
        <div className="h-3 w-2/3 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}
