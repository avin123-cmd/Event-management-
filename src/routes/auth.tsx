import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  CheckCircle2,
  Loader2,
  Lock,
  Mail,
  Ticket,
  Phone,
  ArrowLeft,
  KeyRound,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in or Create an account — EventSansar" },
      {
        name: "description",
        content: "Sign in to your EventSansar account or register a new one.",
      },
      { property: "og:title", content: "Sign in — EventSansar" },
    ],
  }),
  component: Auth,
});

type SignInValues = { email: string; password: string };
type RegisterValues = { name: string; email: string; password: string; confirm: string };

function Auth() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("signin");
  const [submitting, setSubmitting] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  const signInForm = useForm<SignInValues>({
    defaultValues: { email: "ramshrestha12@example.com", password: "" },
  });
  const registerForm = useForm<RegisterValues>({
    defaultValues: {
      name: "Ram Shrestha",
      email: "ramshrestha12@example.com",
      password: "",
      confirm: "",
    },
  });

  const submitSignIn = (values: SignInValues) => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success(`Welcome back, ${values.email.split("@")[0]}!`);
      navigate({ to: "/" });
    }, 900);
  };

  const submitRegister = (values: RegisterValues) => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success(`Account created — welcome, ${values.name}!`);
      navigate({ to: "/" });
    }, 900);
  };

  const password = registerForm.watch("password");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <section className="rounded-3xl gradient-hero p-8 text-primary-foreground shadow-lift sm:p-10 lg:flex-1">
          <span className="grid size-11 place-items-center rounded-xl bg-card/20 backdrop-blur">
            <Ticket className="size-6" />
          </span>
          <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">
            One account for every event you'll love.
          </h1>
          <p className="mt-3 max-w-sm text-sm text-primary-foreground/85 sm:text-base">
            Book tickets in seconds, keep your bookings in one place and get instant QR tickets —
            right from your EventSansar profile.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            {[
              "Instant QR tickets after checkout",
              "Your bookings saved on any device",
              "Early access to trending events",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckCircle2 className="size-4 shrink-0" /> {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="w-full rounded-3xl border border-border bg-card p-6 shadow-lift sm:p-8 lg:max-w-md">
          <Tabs value={tab} onValueChange={(v) => setTab(v)}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">Sign in</TabsTrigger>
              <TabsTrigger value="register">Create account</TabsTrigger>
            </TabsList>

            <TabsContent value="signin" className="mt-6">
              <h2 className="text-xl font-bold">Welcome back</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Enter your credentials to continue.
              </p>
              <form className="mt-6 space-y-4" onSubmit={signInForm.handleSubmit(submitSignIn)}>
                <Field
                  htmlFor="signin-email"
                  label="Email"
                  error={signInForm.formState.errors.email?.message}
                >
                  <Input
                    id="signin-email"
                    type="email"
                    autoComplete="email"
                    placeholder="ramshrestha12@example.com"
                    {...signInForm.register("email", {
                      required: "Email is required",
                      pattern: { value: /\S+@\S+\.\S+/, message: "Enter a valid email" },
                    })}
                  />
                </Field>
                <Field
                  htmlFor="signin-password"
                  label="Password"
                  error={signInForm.formState.errors.password?.message}
                >
                  <Input
                    id="signin-password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    {...signInForm.register("password", {
                      required: "Password is required",
                      minLength: { value: 6, message: "At least 6 characters" },
                    })}
                  />
                </Field>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setForgotOpen(true)}
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Forgot your password?
                  </button>
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="w-full gradient-brand text-primary-foreground shadow-soft hover:opacity-90"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" /> Signing in…
                    </>
                  ) : (
                    <>
                      <Lock className="size-4" /> Sign in
                    </>
                  )}
                </Button>
              </form>
              <p className="mt-5 text-center text-sm text-muted-foreground">
                New here?{" "}
                <button
                  type="button"
                  onClick={() => setTab("register")}
                  className="font-medium text-primary hover:underline"
                >
                  Create an account
                </button>
              </p>
            </TabsContent>

            <TabsContent value="register" className="mt-6">
              <h2 className="text-xl font-bold">Create your account</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Fill in your details to get started in seconds.
              </p>
              <form className="mt-6 space-y-4" onSubmit={registerForm.handleSubmit(submitRegister)}>
                <Field
                  htmlFor="register-name"
                  label="Full name"
                  error={registerForm.formState.errors.name?.message}
                >
                  <Input
                    id="register-name"
                    autoComplete="name"
                    placeholder="Ram Shrestha"
                    {...registerForm.register("name", { required: "Name is required" })}
                  />
                </Field>
                <Field
                  htmlFor="register-email"
                  label="Email"
                  error={registerForm.formState.errors.email?.message}
                >
                  <Input
                    id="register-email"
                    type="email"
                    autoComplete="email"
                    placeholder="ramshrestha12@example.com"
                    {...registerForm.register("email", {
                      required: "Email is required",
                      pattern: { value: /\S+@\S+\.\S+/, message: "Enter a valid email" },
                    })}
                  />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    htmlFor="register-password"
                    label="Password"
                    error={registerForm.formState.errors.password?.message}
                  >
                    <Input
                      id="register-password"
                      type="password"
                      autoComplete="new-password"
                      placeholder="••••••••"
                      {...registerForm.register("password", {
                        required: "Password is required",
                        minLength: { value: 6, message: "At least 6 characters" },
                      })}
                    />
                  </Field>
                  <Field
                    htmlFor="register-confirm"
                    label="Confirm password"
                    error={registerForm.formState.errors.confirm?.message}
                  >
                    <Input
                      id="register-confirm"
                      type="password"
                      autoComplete="new-password"
                      placeholder="••••••••"
                      {...registerForm.register("confirm", {
                        required: "Please confirm your password",
                        validate: (value) => value === password || "Passwords do not match",
                      })}
                    />
                  </Field>
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="w-full gradient-brand text-primary-foreground shadow-soft hover:opacity-90"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" /> Creating account…
                    </>
                  ) : (
                    <>
                      <Mail className="size-4" /> Create account
                    </>
                  )}
                </Button>
              </form>
              <p className="mt-5 text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setTab("signin")}
                  className="font-medium text-primary hover:underline"
                >
                  Sign in
                </button>
              </p>
            </TabsContent>
          </Tabs>

          <div className="mt-6 rounded-xl bg-muted p-3 text-center text-xs text-muted-foreground">
            Demo project — no real account is created. Any credentials work.
          </div>

          <ForgotPasswordDialog open={forgotOpen} onOpenChange={setForgotOpen} />
        </section>
      </main>
      <Footer />
    </div>
  );
}

function ForgotPasswordDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [step, setStep] = useState<"phone" | "otp" | "reset">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const reset = () => {
    setStep("phone");
    setPhone("");
    setOtp("");
    setPassword("");
    setConfirm("");
    setError(null);
    setBusy(false);
  };

  const handleOpenChange = (value: boolean) => {
    if (!value) reset();
    onOpenChange(value);
  };

  const sendOtp = () => {
    if (!/^\+?[0-9]{7,15}$/.test(phone.replace(/\s+/g, ""))) {
      setError("Enter a valid phone number");
      return;
    }
    setError(null);
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setStep("otp");
      toast.success(`OTP sent to ${phone}`);
    }, 800);
  };

  const verifyOtp = () => {
    if (otp.length !== 6) {
      setError("Enter the 6-digit OTP");
      return;
    }
    setError(null);
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setStep("reset");
      toast.success("OTP verified");
    }, 800);
  };

  const savePassword = () => {
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    setError(null);
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      toast.success("Password updated — sign in with your new password");
      handleOpenChange(false);
    }, 900);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {step === "phone" && "Forgot your account?"}
            {step === "otp" && "Verify your number"}
            {step === "reset" && "Set a new password"}
          </DialogTitle>
          <DialogDescription>
            {step === "phone" &&
              "Enter the phone number linked to your account and we'll text you a one-time password."}
            {step === "otp" && `Enter the 6-digit code we sent to ${phone}.`}
            {step === "reset" && "Choose a new password for your account."}
          </DialogDescription>
        </DialogHeader>

        {step === "phone" && (
          <div className="space-y-4">
            <Field htmlFor="forgot-phone" label="Phone number">
              <Input
                id="forgot-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+977 98XXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </Field>
            {error && <p className="text-xs text-destructive">{error}</p>}
            <Button
              type="button"
              size="lg"
              disabled={busy}
              onClick={sendOtp}
              className="w-full gradient-brand text-primary-foreground shadow-soft hover:opacity-90"
            >
              {busy ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Sending OTP…
                </>
              ) : (
                <>
                  <Phone className="size-4" /> Send OTP
                </>
              )}
            </Button>
          </div>
        )}

        {step === "otp" && (
          <div className="space-y-4">
            <div className="flex justify-center">
              <InputOTP
                maxLength={6}
                value={otp}
                onChange={setOtp}
                containerClassName="justify-center"
              >
                <InputOTPGroup>
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <InputOTPSlot key={i} index={i} />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            </div>
            {error && <p className="text-center text-xs text-destructive">{error}</p>}
            <Button
              type="button"
              size="lg"
              disabled={busy}
              onClick={verifyOtp}
              className="w-full gradient-brand text-primary-foreground shadow-soft hover:opacity-90"
            >
              {busy ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Verifying…
                </>
              ) : (
                <>
                  <KeyRound className="size-4" /> Verify OTP
                </>
              )}
            </Button>
            <button
              type="button"
              onClick={() => {
                setStep("phone");
                setOtp("");
                setError(null);
              }}
              className="mx-auto flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" /> Change phone number
            </button>
          </div>
        )}

        {step === "reset" && (
          <div className="space-y-4">
            <Field htmlFor="forgot-password" label="New password">
              <Input
                id="forgot-password"
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>
            <Field htmlFor="forgot-confirm" label="Confirm new password">
              <Input
                id="forgot-confirm"
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
            </Field>
            {error && <p className="text-xs text-destructive">{error}</p>}
            <Button
              type="button"
              size="lg"
              disabled={busy}
              onClick={savePassword}
              className="w-full gradient-brand text-primary-foreground shadow-soft hover:opacity-90"
            >
              {busy ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Updating…
                </>
              ) : (
                <>
                  <Lock className="size-4" /> Reset password
                </>
              )}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Field({
  htmlFor,
  label,
  error,
  children,
}: {
  htmlFor: string;
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={htmlFor} className="mb-1.5 text-xs">
        {label}
      </Label>
      {children}
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
