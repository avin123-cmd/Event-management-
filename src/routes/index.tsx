import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { ArrowRight, CalendarDays, MapPin, Search, Sparkles, Star, TrendingUp } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { EventCard } from "@/components/site/event-card";
import { CATEGORIES, EVENTS, ORGANIZERS, STATS, TESTIMONIALS } from "@/data/events";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EventSansar — Discover & Book Standout Events" },
      {
        name: "description",
        content:
          "Browse concerts, conferences, festivals and workshops. Pick your ticket tier, check out in seconds and get a QR ticket instantly.",
      },
      { property: "og:title", content: "EventSansar — Discover & Book Standout Events" },
      {
        property: "og:description",
        content: "Concerts, conferences, festivals and workshops with instant QR tickets.",
      },
      {
        property: "og:image",
        content:
          "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&q=75&auto=format&fit=crop",
      },
      {
        name: "twitter:image",
        content:
          "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&q=75&auto=format&fit=crop",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const [q, setQ] = useState("");
  const [city, setCity] = useState("");
  const featured = EVENTS.filter((e) => e.featured).slice(0, 3);
  const trending = EVENTS.filter((e) => e.trending).slice(0, 4);
  const upcoming = [...EVENTS].sort((a, b) => a.startDate.localeCompare(b.startDate)).slice(0, 8);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden gradient-hero">
        <div
          aria-hidden
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600&q=70&auto=format&fit=crop)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            mixBlendMode: "overlay",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <Badge className="border-0 bg-card/20 text-primary-foreground backdrop-blur">
              <Sparkles className="mr-1 size-3.5" /> {EVENTS.length} curated events live right now
            </Badge>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] text-primary-foreground sm:text-6xl">
              Find the event you'll still be talking about next year.
            </h1>
            <p className="mt-5 max-w-xl text-base text-primary-foreground/85 sm:text-lg">
              Concerts, conferences, festivals and workshops from vetted organizers. Choose your
              tier, pay in seconds, and walk in with a QR ticket.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-9 rounded-2xl border border-card/30 bg-card/95 p-3 shadow-lift backdrop-blur sm:p-4"
          >
            <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_auto]">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search events, artists, topics…"
                  className="h-12 pl-9"
                />
              </div>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="h-12 pl-9"
                />
              </div>
              <Button
                asChild
                size="lg"
                className="h-12 gradient-brand text-primary-foreground shadow-soft hover:opacity-90"
              >
                <Link to="/events" search={{ q, city }}>
                  Search events
                </Link>
              </Button>
            </div>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl font-bold text-primary-foreground sm:text-3xl">
                  {s.value}
                </p>
                <p className="text-xs text-primary-foreground/75 sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <Section title="Browse by category" subtitle="Five categories, one place to look.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
          {CATEGORIES.map((c) => {
            const Icon = (
              Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>
            )[c.icon];
            return (
              <Link
                key={c.name}
                to="/events"
                search={{ category: c.name }}
                className="group flex items-center gap-3 rounded-xl border border-border bg-card p-3.5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  {Icon ? <Icon className="size-4" /> : null}
                </span>
                <span className="truncate text-sm font-medium">{c.name}</span>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* Featured */}
      <Section
        title="Featured events"
        subtitle="Hand-picked by our team this month."
        action={<ViewAll />}
        muted
      >
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((e, i) => (
            <EventCard key={e.id} event={e} index={i} />
          ))}
        </div>
      </Section>

      {/* Trending */}
      <Section
        title={
          <span className="flex items-center gap-2">
            <TrendingUp className="size-6 text-secondary" /> Trending now
          </span>
        }
        subtitle="Selling fastest in the last 48 hours."
        action={<ViewAll />}
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trending.map((e, i) => (
            <EventCard key={e.id} event={e} index={i} />
          ))}
        </div>
      </Section>

      {/* Upcoming */}
      <Section
        title="Upcoming events"
        subtitle="What's next on the calendar."
        action={<ViewAll />}
        muted
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {upcoming.map((e, i) => (
            <EventCard key={e.id} event={e} index={i} />
          ))}
        </div>
      </Section>

      {/* Organizers */}
      <Section title="Popular organizers" subtitle="Teams that consistently deliver.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ORGANIZERS.slice(0, 5).map((o) => (
            <div
              key={o.id}
              className="rounded-2xl border border-border bg-card p-5 text-center shadow-soft"
            >
              <img
                src={o.avatar}
                alt={`${o.name} logo`}
                loading="lazy"
                className="mx-auto size-16 rounded-full object-cover ring-2 ring-primary/20"
              />
              <h3 className="mt-3 font-display text-sm font-semibold">{o.name}</h3>
              <p className="text-xs text-muted-foreground">{o.city}</p>
              <p className="mt-2 flex items-center justify-center gap-1 text-xs">
                <Star className="size-3.5 fill-accent text-accent" /> {o.rating} · {o.eventsHosted}{" "}
                events
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section
        title="Loved by both sides of the ticket"
        subtitle="Organizers and attendees, same platform."
        muted
      >
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  loading="lazy"
                  className="size-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-border bg-card p-10 text-center shadow-lift sm:p-14">
          <CalendarDays className="size-10 text-primary" />
          <h2 className="max-w-xl text-2xl font-bold sm:text-3xl">
            Ready to find your next <span className="text-gradient-brand">unmissable night</span>?
          </h2>
          <Button
            asChild
            size="lg"
            className="gradient-brand text-primary-foreground shadow-glow hover:opacity-90"
          >
            <Link to="/events">
              Browse all events <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function ViewAll() {
  return (
    <Button asChild variant="ghost" className="text-primary hover:text-primary">
      <Link to="/events">
        View all <ArrowRight className="size-4" />
      </Link>
    </Button>
  );
}

function Section({
  title,
  subtitle,
  action,
  muted,
  children,
}: {
  title: React.ReactNode;
  subtitle?: string;
  action?: React.ReactNode;
  muted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={muted ? "bg-muted/40 py-16" : "py-16"}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
            {subtitle && <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>}
          </div>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}
