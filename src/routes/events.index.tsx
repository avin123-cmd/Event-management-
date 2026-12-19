import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo } from "react";
import { Filter, Search, SlidersHorizontal, X } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { EventCard } from "@/components/site/event-card";
import {
  AGE_LIMITS,
  CATEGORIES,
  CITIES,
  EVENTS,
  formatMoney,
  minPrice,
  TIME_SLOTS,
} from "@/data/events";

const searchSchema = z.object({
  q: z.string().optional(),
  city: z.string().optional(),
  category: z.string().optional(),
  sort: z.enum(["popular", "newest", "price-low", "price-high"]).optional(),
  max: z.number().optional(),
  available: z.boolean().optional(),
  entry: z.enum(["free", "paid"]).optional(),
  reg: z.enum(["ticket", "registration"]).optional(),
  mode: z.enum(["online", "offline"]).optional(),
  family: z.boolean().optional(),
  student: z.boolean().optional(),
  age: z.enum(["All ages", "13+", "16+", "18+"]).optional(),
  time: z.enum(["Morning", "Afternoon", "Evening"]).optional(),
  when: z.enum(["any", "this-month", "next-month"]).optional(),
});

type Search = z.infer<typeof searchSchema>;

export const Route = createFileRoute("/events/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Browse Events — Music, Sports, Fitness, Gaming, Festival | EventSansar" },
      {
        name: "description",
        content:
          "Filter events across music, sports, fitness, gaming and festivals. Filter by location, price, age, online/offline and more on EventSansar.",
      },
      { property: "og:title", content: "Browse Events on EventSansar" },
      {
        property: "og:description",
        content:
          "Filter events by category, city, price, age and availability, then book in seconds.",
      },
    ],
  }),
  component: EventsPage,
});

const SORTS = [
  { value: "popular", label: "Most popular" },
  { value: "newest", label: "Soonest first" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
] as const;

const WHEN_OPTIONS = [
  { value: "any", label: "Any date" },
  { value: "this-month", label: "This month" },
  { value: "next-month", label: "Next month" },
] as const;

function inMonthOffset(iso: string, offset: number) {
  const d = new Date(`${iso}T00:00:00`);
  const now = new Date();
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() + offset;
}

function EventsPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });

  const set = (patch: Partial<Search>) =>
    navigate({ search: (prev: Search) => ({ ...prev, ...patch }), replace: true });

  const results = useMemo(() => {
    const q = (search.q ?? "").trim().toLowerCase();
    let list = EVENTS.filter((e) => {
      if (
        q &&
        !`${e.title} ${e.tagline} ${e.eventType} ${e.tags.join(" ")} ${e.category}`
          .toLowerCase()
          .includes(q)
      )
        return false;
      if (search.city && e.city !== search.city) return false;
      if (search.category && e.category !== search.category) return false;
      if (search.entry && e.entry !== search.entry) return false;
      if (search.reg && e.registration !== search.reg) return false;
      if (search.mode && e.mode !== search.mode) return false;
      if (search.family && !e.familyFriendly) return false;
      if (search.student && !e.studentFriendly) return false;
      if (search.age && e.ageLimit !== search.age) return false;
      if (search.time && e.timeSlot !== search.time) return false;
      if (search.when === "this-month" && !inMonthOffset(e.startDate, 0)) return false;
      if (search.when === "next-month" && !inMonthOffset(e.startDate, 1)) return false;
      if (search.max != null && minPrice(e) > search.max) return false;
      if (search.available && e.seatsLeft <= 0) return false;
      return true;
    });

    const sort = search.sort ?? "popular";
    list = [...list].sort((a, b) => {
      if (sort === "newest") return a.startDate.localeCompare(b.startDate);
      if (sort === "price-low") return minPrice(a) - minPrice(b);
      if (sort === "price-high") return minPrice(b) - minPrice(a);
      return b.rating - a.rating;
    });
    return list;
  }, [search]);

  const activeCount = [
    search.q,
    search.city,
    search.category,
    search.max,
    search.available,
    search.entry,
    search.reg,
    search.mode,
    search.family,
    search.student,
    search.age,
    search.time,
    search.when && search.when !== "any",
  ].filter(Boolean).length;

  const filters = (
    <div className="space-y-7">
      <ChipFilter
        label="Location"
        options={CITIES.map((c) => ({ value: c, label: c }))}
        value={search.city}
        onChange={(v) => set({ city: v })}
      />

      <ChipFilter
        label="Category"
        options={CATEGORIES.map((c) => ({ value: c.name, label: c.name }))}
        value={search.category}
        onChange={(v) => set({ category: v })}
      />

      <ChipFilter
        label="Price"
        options={[
          { value: "free", label: "Free" },
          { value: "paid", label: "Paid" },
        ]}
        value={search.entry}
        onChange={(v) => set({ entry: v as Search["entry"] })}
      />

      <ChipFilter
        label="Booking"
        options={[
          { value: "ticket", label: "Ticket required" },
          { value: "registration", label: "Free registration" },
        ]}
        value={search.reg}
        onChange={(v) => set({ reg: v as Search["reg"] })}
      />

      <ChipFilter
        label="Format"
        options={[
          { value: "online", label: "Online" },
          { value: "offline", label: "Offline" },
        ]}
        value={search.mode}
        onChange={(v) => set({ mode: v as Search["mode"] })}
      />

      <ChipFilter
        label="Time of day"
        options={TIME_SLOTS.map((t) => ({ value: t, label: t }))}
        value={search.time}
        onChange={(v) => set({ time: v as Search["time"] })}
      />

      <ChipFilter
        label="Age restriction"
        options={AGE_LIMITS.map((a) => ({ value: a, label: a }))}
        value={search.age}
        onChange={(v) => set({ age: v as Search["age"] })}
      />

      <div>
        <h3 className="mb-3 text-sm font-semibold">Date</h3>
        <Select
          value={search.when ?? "any"}
          onValueChange={(v) => set({ when: v === "any" ? undefined : (v as Search["when"]) })}
        >
          <SelectTrigger className="h-10 w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {WHEN_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <CheckRow
          label="Family-friendly"
          checked={!!search.family}
          onCheckedChange={(v) => set({ family: v ? true : undefined })}
        />
        <CheckRow
          label="Student-friendly"
          checked={!!search.student}
          onCheckedChange={(v) => set({ student: v ? true : undefined })}
        />
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold">
          Max price: {formatMoney(search.max ?? 25000)}
        </h3>
        <Slider
          value={[search.max ?? 25000]}
          min={500}
          max={25000}
          step={500}
          onValueChange={([v]) => set({ max: v })}
        />
      </div>

      <div>
        <CheckRow
          label="Only events with seats left"
          checked={!!search.available}
          onCheckedChange={(v) => set({ available: v ? true : undefined })}
        />
      </div>

      <Button
        variant="outline"
        className="w-full"
        onClick={() => navigate({ search: {}, replace: true })}
      >
        <X className="size-4" /> Clear filters
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="border-b border-border bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <nav className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground">
              Home
            </Link>{" "}
            / <span className="text-foreground">Events</span>
          </nav>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Browse events</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {results.length} event{results.length === 1 ? "" : "s"} match your filters
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-[1.4fr_auto]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search.q ?? ""}
                onChange={(e) => set({ q: e.target.value || undefined })}
                placeholder="Search events…"
                className="h-11 bg-card pl-9"
              />
            </div>
            <Select
              value={search.sort ?? "popular"}
              onValueChange={(v) => set({ sort: v as Search["sort"] })}
            >
              <SelectTrigger className="h-11 bg-card sm:w-52">
                <SlidersHorizontal className="size-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SORTS.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid lg:grid-cols-[280px_1fr] lg:px-8">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border border-border bg-card p-5 shadow-soft">
            {filters}
          </div>
        </aside>

        <div>
          <div className="mb-5 flex items-center justify-between lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline">
                  <Filter className="size-4" /> Filters
                  {activeCount > 0 && <Badge className="ml-1">{activeCount}</Badge>}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[85vw] overflow-y-auto p-6 sm:max-w-sm">
                <SheetHeader className="px-0">
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-4">{filters}</div>
              </SheetContent>
            </Sheet>
          </div>

          {results.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card p-16 text-center">
              <Search className="mx-auto size-10 text-muted-foreground" />
              <h2 className="mt-4 text-lg font-semibold">No events found</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Try widening your filters or clearing the category chip.
              </p>
              <Button
                className="mt-5"
                variant="outline"
                onClick={() => navigate({ search: {}, replace: true })}
              >
                Clear all filters
              </Button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((e, i) => (
                <EventCard key={e.id} event={e} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

function ChipFilter({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value?: string | undefined;
  onChange: (value: string | undefined) => void | Promise<unknown>;
}) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold">{label}</h3>
      <div className="flex flex-wrap gap-2">
        <FilterChip active={!value} onClick={() => onChange(undefined)}>
          All
        </FilterChip>
        {options.map((o) => (
          <FilterChip
            key={o.value}
            active={value === o.value}
            onClick={() => onChange(value === o.value ? undefined : o.value)}
          >
            {o.label}
          </FilterChip>
        ))}
      </div>
    </div>
  );
}

function CheckRow({
  label,
  checked,
  onCheckedChange,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
      <Checkbox checked={checked} onCheckedChange={(v) => onCheckedChange(!!v)} />
      {label}
    </label>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}
