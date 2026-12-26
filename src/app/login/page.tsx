"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";

import { loginAdmin } from "@/services/auth.service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      toast.error("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      await loginAdmin({
        email: email.trim(),
        password,
      });

      toast.success("Login successful!");

      router.replace("/admin/participants");
    } catch {
      toast.error("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10">
      <div className="pointer-events-none absolute -left-40 -top-40 size-[500px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 size-[500px] rounded-full bg-blue-500/10 blur-[120px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl backdrop-blur-xl lg:grid-cols-2">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-sidebar p-12 lg:flex">
          <div className="absolute -right-20 -top-20 size-72 rounded-full border border-primary/10" />
          <div className="absolute -right-10 -top-10 size-52 rounded-full border border-primary/10" />

          <div>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Certificate Management
            </p>

            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-sidebar-foreground">
              Swarna
              <br />
              <span className="text-primary">Drushticon</span>
            </h1>

            <p className="mt-5 max-w-sm text-sm leading-7 text-sidebar-foreground/60">
              A centralized platform to manage participants, certificates, event
              records and administrative operations seamlessly.
            </p>
          </div>

          <div className="space-y-5">
            <div className="h-px bg-gradient-to-r from-primary/40 to-transparent" />

            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                <ShieldCheck className="size-5" />
              </div>

              <div>
                <p className="text-sm font-medium text-sidebar-foreground">
                  Secure Admin Access
                </p>
                <p className="mt-1 text-xs text-sidebar-foreground/50">
                  Authorized administrators only
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-14">
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <div>
              <h1 className="text-xl font-bold text-foreground">
                Swarna <span className="text-primary">Drushticon</span>
              </h1>
              <p className="text-xs text-muted-foreground">
                Certificate Management
              </p>
            </div>
          </div>

          <div className="mb-9">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5">
              <span className="size-1.5 rounded-full bg-primary" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                Admin Portal
              </span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-card-foreground">
              Welcome back
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Sign in to access your administration dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2.5">
              <Label
                htmlFor="email"
                className="text-sm font-medium text-card-foreground"
              >
                Email Address
              </Label>

              <div className="group relative">
                <Mail className="absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />

                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-12 rounded-xl border-input bg-background/60 pl-11 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary/60 focus-visible:ring-primary/20"
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <Label
                htmlFor="password"
                className="text-sm font-medium text-card-foreground"
              >
                Password
              </Label>

              <div className="group relative">
                <LockKeyhole className="absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />

                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="h-12 rounded-xl border-input bg-background/60 pr-12 pl-11 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary/60 focus-visible:ring-primary/20"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-primary"
                >
                  {showPassword ? (
                    <EyeOff className="size-[18px]" />
                  ) : (
                    <Eye className="size-[18px]" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="group h-12 w-full rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-lg shadow-primary/10 transition-all hover:bg-primary/90 hover:shadow-primary/20"
              disabled={loading}
            >
              {loading ? (
                "Signing in..."
              ) : (
                <>
                  Sign In
                  <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-9 flex items-center justify-center gap-2 border-t border-border pt-6">
            <ShieldCheck className="size-4 text-emerald-400" />
            <p className="text-xs text-muted-foreground">
              Authorized administrators only.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
