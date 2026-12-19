import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Ticket, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const COLUMNS = [
  { title: "Discover", links: ["Browse events", "Categories", "Trending", "Near you"] },
  {
    title: "Organizers",
    links: ["Create an event", "Pricing", "Organizer guide", "Success stories"],
  },
  { title: "Company", links: ["About", "Careers", "Press", "Contact"] },
  { title: "Support", links: ["Help center", "Refund policy", "Terms", "Privacy"] },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-3xl gradient-hero p-8 shadow-lift sm:p-12">
          <div className="grid items-center gap-6 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-primary-foreground sm:text-3xl">
                Never miss the event you'd have loved
              </h2>
              <p className="mt-2 max-w-md text-sm text-primary-foreground/80">
                One weekly email with the best events in your city. No spam, unsubscribe anytime.
              </p>
            </div>
            <form
              className="flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("You're subscribed! Check your inbox for a confirmation.");
                (e.target as HTMLFormElement).reset();
              }}
            >
              <Input
                required
                type="email"
                name="email"
                placeholder="ramshrestha12@example.com"
                className="h-12 border-transparent bg-card/95 text-foreground"
              />
              <Button
                type="submit"
                size="lg"
                variant="secondary"
                className="h-12 shrink-0 font-semibold"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-xl gradient-brand">
                <Ticket className="size-5 text-primary-foreground" />
              </span>
              <span className="font-display text-lg font-bold">EventSansar</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              The modern ticketing platform for organizers who care about the details — and the
              people who show up.
            </p>
            <div className="mt-5 flex gap-2">
              {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                <span
                  key={i}
                  className="grid size-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <Icon className="size-4" />
                </span>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link
                      to="/events"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} EventSansar. Demo project — payments are simulated.</p>
          <p>Built with React, TanStack Router & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
