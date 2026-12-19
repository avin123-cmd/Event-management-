import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  ExternalLink,
  Heart,
  MapPin,
  Minus,
  Plus,
  Share2,
  Star,
  Tag,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import {
  COUPONS,
  EVENTS,
  formatDateLong,
  formatMoney,
  getEvent,
  getOrganizer,
  isUpcoming,
  type EventItem,
  type TicketTier,
} from "@/data/events";

export const Route = createFileRoute("/events/$eventId")({
  loader: ({ params }) => {
    const event = getEvent(params.eventId);
    if (!event) throw notFound();
    return { event };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Event not found — EventSansar" }, { name: "robots", content: "noindex" }],
      };
    }
    const e = loaderData.event;
    return {
      meta: [
        { title: `${e.title} — ${e.city} | EventSansar` },
        {
          name: "description",
          content: `${e.tagline}. ${formatDateLong(e.startDate)} at ${e.venue}, ${e.city}.`,
        },
        { property: "og:title", content: `${e.title} — ${e.city}` },
        { property: "og:description", content: e.tagline },
        { property: "og:image", content: e.banner },
        { name: "twitter:image", content: e.banner },
      ],
    };
  },
  component: EventDetail,
});

function EventDetail() {
  const { event } = Route.useLoaderData() as { event: EventItem };
  const navigate = useNavigate();
  const organizer = getOrganizer(event.organizerId);

  const [tier, setTier] = useState<TicketTier>(event.tickets[0]!);
  const [qty, setQty] = useState(1);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [fav, setFav] = useState(false);
  const [activeImage, setActiveImage] = useState(event.banner);

  const subtotal = tier.price * qty;
  const total = useMemo(() => subtotal * (1 - discount), [subtotal, discount]);

  const applyCoupon = () => {
    const rate = COUPONS[coupon.trim().toUpperCase()];
    if (rate) {
      setDiscount(rate);
      toast.success(`Coupon applied — ${rate * 100}% off`);
    } else {
      setDiscount(0);
      toast.error("That coupon code isn't valid. Try EVENTSANSAR10.");
    }
  };

  const related = EVENTS.filter((e) => e.category === event.category && e.id !== event.id).slice(
    0,
    3,
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="relative h-[42vh] min-h-[300px] w-full overflow-hidden">
        <img src={activeImage} alt={`${event.title} banner`} className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
            <nav className="mb-3 text-xs text-muted-foreground">
              <Link to="/" className="hover:text-foreground">
                Home
              </Link>{" "}
              /{" "}
              <Link to="/events" className="hover:text-foreground">
                Events
              </Link>{" "}
              / <span className="text-foreground">{event.category}</span>
            </nav>
            <div className="flex items-center gap-2">
              {isUpcoming(event) && (
                <span className="-rotate-2 rounded-md bg-red-600 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white shadow-lg ring-2 ring-white/20">
                  Upcoming
                </span>
              )}
              <Badge className="gradient-brand border-0 text-primary-foreground">
                {event.category}
              </Badge>
            </div>
            <h1 className="mt-3 max-w-3xl text-3xl font-bold sm:text-5xl">{event.title}</h1>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
        <div className="min-w-0">
          <div className="flex flex-wrap gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
            <Meta icon={CalendarDays} label="Date" value={formatDateLong(event.startDate)} />
            <Meta
              icon={Clock}
              label="Time"
              value={`${event.timeSlot} · ${event.startTime} – ${event.endTime}`}
            />
            <Meta icon={MapPin} label="Venue" value={`${event.venue}, ${event.city}`} />
            <Meta icon={Users} label="Seats left" value={event.seatsLeft.toLocaleString()} />
          </div>

          <div className="mt-5 grid gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft sm:grid-cols-2 lg:grid-cols-4">
            <Info label="Event type" value={event.eventType} />
            <Info label="Entry" value={event.entry === "free" ? "Free" : "Paid"} />
            <Info
              label="Booking"
              value={event.registration === "ticket" ? "Ticket required" : "Free registration"}
            />
            <Info label="Format" value={event.mode === "online" ? "Online" : "Offline"} />
            <Info label="Time" value={event.timeSlot} />
            <Info label="Age" value={event.ageLimit} />
            <Info label="Family-friendly" value={event.familyFriendly ? "Yes" : "No"} />
            <Info label="Student-friendly" value={event.studentFriendly ? "Yes" : "No"} />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => setFav((v) => !v)}>
              <Heart className={`size-4 ${fav ? "fill-destructive text-destructive" : ""}`} />
              {fav ? "Saved" : "Save"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (typeof navigator !== "undefined" && navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.href);
                }
                toast.success("Event link copied to clipboard");
              }}
            >
              <Share2 className="size-4" /> Share
            </Button>
            <span className="flex items-center gap-1 text-sm">
              <Star className="size-4 fill-accent text-accent" /> {event.rating}
              <span className="text-muted-foreground">({event.reviewCount} reviews)</span>
            </span>
          </div>

          <div className="mt-6 grid grid-cols-4 gap-3">
            {[event.banner, ...event.gallery].slice(0, 4).map((src) => (
              <button
                key={src}
                onClick={() => setActiveImage(src)}
                className={`overflow-hidden rounded-xl border-2 transition-all ${
                  activeImage === src
                    ? "border-primary"
                    : "border-transparent opacity-80 hover:opacity-100"
                }`}
              >
                <img
                  src={src}
                  alt="Event gallery"
                  loading="lazy"
                  className="aspect-video size-full object-cover"
                />
              </button>
            ))}
          </div>

          <Tabs defaultValue="about" className="mt-8">
            <TabsList className="flex w-full flex-wrap justify-start">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="agenda">Agenda</TabsTrigger>
              <TabsTrigger value="facilities">Facilities</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>

            <TabsContent value="about" className="mt-6 space-y-4">
              {event.description.split("\n\n").map((p, i) => (
                <p key={i} className="text-sm leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
              <div className="flex flex-wrap gap-2 pt-2">
                {event.tags.map((t) => (
                  <Badge key={t} variant="secondary">
                    #{t}
                  </Badge>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="agenda" className="mt-6">
              <Accordion
                type="single"
                collapsible
                className="rounded-2xl border border-border bg-card px-4"
              >
                {event.agenda.map((a) => (
                  <AccordionItem key={a.time} value={a.time}>
                    <AccordionTrigger className="text-sm">
                      <span className="flex items-center gap-3">
                        <span className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-xs text-primary">
                          {a.time}
                        </span>
                        {a.title}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground">
                      {a.detail}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>

            <TabsContent value="facilities" className="mt-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {event.facilities.map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-2 rounded-xl border border-border bg-card p-3 text-sm shadow-soft"
                  >
                    <Check className="size-4 text-success" /> {f}
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6 space-y-4">
              {event.reviews.map((r) => (
                <div
                  key={r.id}
                  className="rounded-2xl border border-border bg-card p-5 shadow-soft"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={r.avatar}
                      alt={r.author}
                      loading="lazy"
                      className="size-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold">{r.author}</p>
                      <p className="text-xs text-muted-foreground">{r.date}</p>
                    </div>
                    <span className="ml-auto flex gap-0.5">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star key={i} className="size-3.5 fill-accent text-accent" />
                      ))}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{r.body}</p>
                </div>
              ))}
            </TabsContent>
          </Tabs>

          {/* Organizer + location */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <h2 className="text-sm font-semibold">Organizer</h2>
              <div className="mt-3 flex items-center gap-3">
                <img
                  src={organizer.avatar}
                  alt={organizer.name}
                  className="size-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold">{organizer.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {organizer.eventsHosted} events · ⭐ {organizer.rating}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{organizer.bio}</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <h2 className="text-sm font-semibold">Location</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                {event.venue}
                <br />
                {event.city}, {event.country}
              </p>
              <a
                href={event.mapLink}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                Open in Google Maps <ExternalLink className="size-3.5" />
              </a>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-10">
              <h2 className="text-xl font-bold">More {event.category} events</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {related.map((e) => (
                  <Link
                    key={e.id}
                    to="/events/$eventId"
                    params={{ eventId: e.id }}
                    className="group overflow-hidden rounded-xl border border-border bg-card shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
                  >
                    <img
                      src={e.banner}
                      alt={e.title}
                      loading="lazy"
                      className="aspect-video w-full object-cover"
                    />
                    <p className="line-clamp-2 p-3 text-sm font-medium group-hover:text-primary">
                      {e.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Booking panel */}
        <aside>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="sticky top-24 rounded-2xl border border-border bg-card p-5 shadow-lift"
          >
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Select your ticket
            </p>

            <div className="mt-3 space-y-2">
              {event.tickets.map((t) => (
                <button
                  key={t.name}
                  onClick={() => {
                    setTier(t);
                    setQty(1);
                  }}
                  className={`w-full rounded-xl border p-3 text-left transition-all ${
                    tier.name === t.name
                      ? "border-primary bg-primary/5 shadow-soft"
                      : "border-border hover:border-primary/40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">{t.name}</span>
                    <span className="font-display text-sm font-bold text-primary">
                      {formatMoney(t.price)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {t.seats.toLocaleString()} seats · {t.perks[0]}
                  </p>
                </button>
              ))}
            </div>

            <Separator className="my-4" />

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Quantity</span>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  <Minus className="size-3.5" />
                </Button>
                <span className="w-9 text-center text-sm font-semibold">{qty}</span>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  onClick={() => setQty((q) => Math.min(10, q + 1))}
                >
                  <Plus className="size-3.5" />
                </Button>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Coupon code"
                  className="h-10 pl-8 text-sm"
                />
              </div>
              <Button variant="outline" className="h-10" onClick={applyCoupon}>
                Apply
              </Button>
            </div>

            <Separator className="my-4" />

            <dl className="space-y-1.5 text-sm">
              <Row label={`${tier.name} × ${qty}`} value={formatMoney(subtotal)} />
              {discount > 0 && (
                <Row
                  label={`Discount (${discount * 100}%)`}
                  value={`−${formatMoney(subtotal * discount)}`}
                  accent
                />
              )}
              <Row label="Total" value={formatMoney(total)} bold />
            </dl>

            <Button
              size="lg"
              className="mt-5 w-full gradient-brand text-primary-foreground shadow-glow hover:opacity-90"
              onClick={() =>
                navigate({
                  to: "/checkout",
                  search: { eventId: event.id, tier: tier.name, qty, discount },
                })
              }
            >
              Proceed to checkout <ArrowRight className="size-4" />
            </Button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Simulated payment — no card is charged.
            </p>
          </motion.div>
        </aside>
      </div>

      <Footer />
    </div>
  );
}

function Row({
  label,
  value,
  bold,
  accent,
}: {
  label: string;
  value: string;
  bold?: boolean;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <dt className={bold ? "font-semibold" : "text-muted-foreground"}>{label}</dt>
      <dd className={bold ? "font-display text-lg font-bold" : accent ? "text-success" : ""}>
        {value}
      </dd>
    </div>
  );
}

function Meta({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-[45%] items-center gap-3 sm:min-w-0 sm:flex-1">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-muted/40 p-3">
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm font-medium">{value}</p>
    </div>
  );
}
