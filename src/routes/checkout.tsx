import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { CreditCard, Loader2, Lock, QrCode, Receipt, ShieldCheck } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { formatDateLong, formatMoney, getEvent } from "@/data/events";
import { newBookingId, saveBooking } from "@/lib/bookings";

type PaymentMethod = "Card" | "eSewa" | "Khalti";

const searchSchema = z.object({
  eventId: z.string(),
  tier: z.string(),
  qty: z.number().min(1).max(10),
  discount: z.number().min(0).max(1).optional(),
});

export const Route = createFileRoute("/checkout")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Secure Checkout — EventSansar" },
      { name: "description", content: "Review your ticket order and complete your simulated payment on EventSansar." },
      { property: "og:title", content: "Secure Checkout — EventSansar" },
      { property: "og:description", content: "Review your order and complete checkout." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

type FormValues = {
  name: string;
  email: string;
  phone: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
};

function Checkout() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Card");
  const [paidConfirmed, setPaidConfirmed] = useState(false);
  const referenceId = useMemo(
    () => `EPAY-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    [],
  );
  const event = getEvent(search.eventId);
  const tier = event?.tickets.find((t) => t.name === search.tier);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { name: "", email: "", phone: "", cardName: "", cardNumber: "", expiry: "", cvc: "" },
  });

  if (!event || !tier) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="mx-auto max-w-xl px-4 py-24 text-center">
          <h1 className="text-2xl font-bold">We couldn't find that order</h1>
          <p className="mt-2 text-sm text-muted-foreground">Pick an event and ticket tier to start checkout.</p>
          <Button asChild className="mt-6">
            <Link to="/events">Browse events</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const discount = search.discount ?? 0;
  const subtotal = tier.price * search.qty;
  const discountAmount = subtotal * discount;
  const taxable = subtotal - discountAmount;
  const tax = taxable * 0.08;
  const serviceFee = taxable * 0.035 + 1.5;
  const grandTotal = taxable + tax + serviceFee;

  const onSubmit = (values: FormValues) => {
    if (paymentMethod !== "Card" && !paidConfirmed) {
      toast.error(`Confirm you've completed the payment via ${paymentMethod} first`);
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      const id = newBookingId();
      saveBooking({
        id,
        eventId: event.id,
        eventTitle: event.title,
        banner: event.banner,
        tier: tier.name,
        quantity: search.qty,
        total: grandTotal,
        date: event.startDate,
        createdAt: new Date().toISOString(),
        attendee: { name: values.name, email: values.email },
        paymentMethod,
        ...(paymentMethod !== "Card" ? { paymentReference: referenceId } : {}),
        paymentStatus: "Paid",
        status: "Confirmed",
      });
      toast.success("Payment successful — your ticket is ready");
      navigate({ to: "/booking/$bookingId", params: { bookingId: id } });
    }, 1600);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <nav className="text-xs text-muted-foreground">
          <Link to="/events" className="hover:text-foreground">
            Events
          </Link>{" "}
          /{" "}
          <Link to="/events/$eventId" params={{ eventId: event.id }} className="hover:text-foreground">
            {event.title}
          </Link>{" "}
          / <span className="text-foreground">Checkout</span>
        </nav>
        <h1 className="mt-2 text-3xl font-bold">Secure checkout</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            <Card title="Attendee details">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field htmlFor="name" label="Full name" error={errors.name?.message}>
                  <Input id="name" {...register("name", { required: "Name is required" })} placeholder="Ram Shrestha" />
                </Field>
                <Field htmlFor="email" label="Email" error={errors.email?.message}>
                  <Input
                    type="email"
                    placeholder="ramshrestha123@gmail.com"
                    id="email" {...register("email", {
                      required: "Email is required",
                      pattern: { value: /\S+@\S+\.\S+/, message: "Enter a valid email" },
                    })}
                  />
                </Field>
                <Field htmlFor="phone" label="Phone" error={errors.phone?.message} className="sm:col-span-2">
                  <Input
                    placeholder="+977"
                    id="phone" {...register("phone", { required: "Phone is required", minLength: { value: 7, message: "Too short" } })}
                  />
                </Field>
              </div>
            </Card>

            <Card title="Payment" icon={<Lock className="size-4 text-success" />}>
              <RadioGroup
                value={paymentMethod}
                onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}
                className="grid gap-3 sm:grid-cols-3"
              >
                <PaymentOption value="Card" current={paymentMethod} icon={<CreditCard className="size-4" />}>
                  Card
                </PaymentOption>
                <PaymentOption
                  value="eSewa"
                  current={paymentMethod}
                  icon={<span className="font-extrabold text-[#60BB46]">eSewa</span>}
                >
                  eSewa
                </PaymentOption>
                <PaymentOption
                  value="Khalti"
                  current={paymentMethod}
                  icon={<span className="font-extrabold text-[#5C2D91]">Khalti</span>}
                >
                  Khalti
                </PaymentOption>
              </RadioGroup>

              {paymentMethod === "Card" && (
                <>
                  <div className="mb-5 mt-5 rounded-xl gradient-hero p-5 text-primary-foreground shadow-lift">
                    <CreditCard className="size-7" />
                    <p className="mt-6 font-mono text-lg tracking-[0.2em]">•••• •••• •••• 4242</p>
                    <div className="mt-3 flex justify-between text-xs uppercase tracking-wide opacity-80">
                      <span>Demo card</span>
                      <span>12 / 29</span>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field htmlFor="cardName" label="Name on card" error={errors.cardName?.message} className="sm:col-span-2">
                      <Input id="cardName" {...register("cardName", { required: "Required" })} />
                    </Field>
                    <Field htmlFor="cardNumber" label="Card number" error={errors.cardNumber?.message} className="sm:col-span-2">
                      <Input
                        inputMode="numeric"
                        id="cardNumber" {...register("cardNumber", {
                          required: "Card number is required",
                          minLength: { value: 12, message: "Enter at least 12 digits" },
                        })}
                      />
                    </Field>
                    <Field htmlFor="expiry" label="Expiry" error={errors.expiry?.message}>
                      <Input id="expiry" {...register("expiry", { required: "Required" })} />
                    </Field>
                    <Field htmlFor="cvc" label="CVC" error={errors.cvc?.message}>
                      <Input
                        inputMode="numeric"
                        id="cvc" {...register("cvc", { required: "Required", minLength: { value: 3, message: "3 digits" } })}
                      />
                    </Field>
                  </div>
                </>
              )}

              {paymentMethod !== "Card" && (
                <div className="mt-5 grid gap-4 rounded-xl border border-border bg-muted/40 p-4 sm:grid-cols-[auto_1fr]">
                  <div className="mx-auto grid size-44 place-items-center rounded-xl bg-white p-3">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                        `${paymentMethod.toUpperCase()}|EVENTSANSAR|${referenceId}|${grandTotal.toFixed(2)}`,
                      )}`}
                      alt={`${paymentMethod} payment QR code`}
                      width={176}
                      height={176}
                      className="rounded-lg"
                    />
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center gap-2 font-semibold">
                      <QrCode className="size-4 text-primary" /> Scan & pay with {paymentMethod}
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Open your {paymentMethod} app and scan the QR to pay{" "}
                      <span className="font-semibold text-foreground">{formatMoney(grandTotal)}</span> to EventSansar.
                    </p>
                    <div className="rounded-lg bg-card p-3 text-xs text-muted-foreground shadow-soft">
                      <p>
                        <span className="font-medium text-foreground">Merchant:</span> EventSansar (Demo)
                      </p>
                      <p>
                        <span className="font-medium text-foreground">Reference:</span>{" "}
                        <span className="font-mono">{referenceId}</span>
                      </p>
                      <p>
                        <span className="font-medium text-foreground">Amount:</span> {formatMoney(grandTotal)}
                      </p>
                    </div>
                    <label className="flex cursor-pointer items-start gap-2 pt-1">
                      <Checkbox
                        checked={paidConfirmed}
                        onCheckedChange={(v) => setPaidConfirmed(!!v)}
                        className="mt-0.5"
                      />
                      <span className="text-xs text-muted-foreground">
                        I've completed the payment via the {paymentMethod} app
                      </span>
                    </label>
                  </div>
                </div>
              )}

              <div className="mt-5 rounded-xl border border-destructive/30 bg-destructive/5 p-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-destructive">
                  <Receipt className="size-4" /> Receipt required the following day
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Please submit/show your{" "}
                  {paymentMethod === "Card" ? "payment confirmation" : `${paymentMethod} receipt`} at the event venue
                  the following day to verify this booking. Keep the receipt or a screenshot from your{" "}
                  {paymentMethod === "Card" ? "bank" : `${paymentMethod} app`}.
                </p>
              </div>

              <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="size-4 text-success" /> This is a simulated gateway. No real payment is
                processed and no card data is stored.
              </p>
            </Card>
          </div>

          <aside>
            <div className="sticky top-24 rounded-2xl border border-border bg-card p-5 shadow-lift">
              <div className="flex gap-3">
                <img src={event.banner} alt={event.title} className="size-16 rounded-xl object-cover" />
                <div className="min-w-0">
                  <p className="line-clamp-2 text-sm font-semibold">{event.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{formatDateLong(event.startDate)}</p>
                  <p className="text-xs text-muted-foreground">
                    {event.venue}, {event.city}
                  </p>
                </div>
              </div>

              <Separator className="my-4" />

              <dl className="space-y-2 text-sm">
                <Line label={`${tier.name} × ${search.qty}`} value={formatMoney(subtotal)} />
                {discount > 0 && (
                  <Line label={`Discount (${Math.round(discount * 100)}%)`} value={`−${formatMoney(discountAmount)}`} />
                )}
                <Line label="Tax (8%)" value={formatMoney(tax)} />
                <Line label="Service charge" value={formatMoney(serviceFee)} />
                <Separator className="my-2" />
                <div className="flex items-center justify-between">
                  <dt className="font-semibold">Grand total</dt>
                  <dd className="font-display text-2xl font-bold text-primary">{formatMoney(grandTotal)}</dd>
                </div>
              </dl>

              <Button
                type="submit"
                size="lg"
                disabled={processing || (paymentMethod !== "Card" && !paidConfirmed)}
                className="mt-5 w-full gradient-brand text-primary-foreground shadow-glow hover:opacity-90"
              >
                {processing ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Processing payment…
                  </>
                ) : paymentMethod === "Card" ? (
                  <>Pay {formatMoney(grandTotal)}</>
                ) : (
                  <>
                    <QrCode className="size-4" /> I've paid — confirm booking
                  </>
                )}
              </Button>
            </div>
          </aside>
        </form>
      </div>
      <Footer />
    </div>
  );
}

function Card({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6 shadow-soft">
      <h2 className="mb-5 flex items-center gap-2 text-base font-semibold">
        {title} {icon}
      </h2>
      {children}
    </section>
  );
}

function Field({
  htmlFor,
  label,
  error,
  className,
  children,
}: {
  htmlFor: string;
  label: string;
  error?: string | undefined;
  className?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <Label htmlFor={htmlFor} className="mb-1.5 text-xs">
        {label}
      </Label>
      {children}
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function PaymentOption({
  value,
  current,
  icon,
  children,
}: {
  value: PaymentMethod;
  current: PaymentMethod;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  const active = value === current;
  return (
    <label
      className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium transition-all ${
        active ? "border-primary bg-primary/5 shadow-soft" : "border-border bg-card hover:border-primary/40"
      }`}
    >
      <RadioGroupItem value={value} className="size-4" />
      {icon}
      {children}
    </label>
  );
}