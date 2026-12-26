"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Award, Download, Search, Loader2 } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  lookupPublicCertificates,
  downloadPublicCertificate,
  type CertificateLookupResponse,
} from "@/services/public-certificate.service";
import Image from "next/image";
export function PublicCertificatePortal() {
  const [mobile, setMobile] = useState("");
  const [participant, setParticipant] =
    useState<CertificateLookupResponse | null>(null);

  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState<
    "CONFERENCE" | "WORKSHOP" | null
  >(null);

  const handleLookup = async () => {
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      toast.error("Please enter a valid 10-digit mobile number.");
      return;
    }

    try {
      setLoading(true);
      setParticipant(null);

      const result = await lookupPublicCertificates(mobile);

      setParticipant(result);
      toast.success("Certificates fetched successfully.");
    } catch {
      toast.error("No certificates found for this mobile number.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (certificateType: "CONFERENCE" | "WORKSHOP") => {
    try {
      setDownloading(certificateType);

      const blob = await downloadPublicCertificate(mobile, certificateType);

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `${certificateType.toLowerCase()}-certificate-${mobile}.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);

      toast.success("Certificate downloaded successfully.");
    } catch {
      toast.error("Unable to download certificate. Please try again.");
    } finally {
      setDownloading(null);
    }
  };

  const hasCertificates =
    participant?.eligibleCertificates.conference ||
    participant?.eligibleCertificates.workshop;

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10">
    
      <div className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 size-96 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-2xl space-y-8">
      
        <div className="text-center">
  
          <div className="mx-auto mb-6 flex size-40 items-center justify-center rounded-3xl border border-primary/20 bg-card p-3 shadow-lg shadow-primary/10">
            <Image
              src="/images/event-logo.webp"
              alt="Swarna Drushticon Event Logo"
              width={300}
              height={200}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="mb-3 flex items-center justify-center gap-2">
            <span className="h-px w-10 bg-primary/50" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Swarna Drushticon
            </span>
            <span className="h-px w-10 bg-primary/50" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Certificate Portal
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
            Welcome! Enter your registered mobile number to find and download
            your event certificates.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/5">
          <div className="border-b border-border bg-primary/5 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Award className="size-6" />
              </div>

              <div>
                <h2 className="font-semibold text-foreground">
                  Find Your Certificates
                </h2>
                <p className="text-xs text-muted-foreground">
                  Enter your registered mobile number
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5 p-6 sm:p-8">
            <div className="space-y-2">
              <label
                htmlFor="mobile"
                className="text-sm font-semibold text-foreground"
              >
                Registered Mobile Number
              </label>

              <Input
                id="mobile"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                placeholder="Enter 10-digit mobile number"
                value={mobile}
                onChange={(event) => {
                  setMobile(event.target.value.replace(/\D/g, "").slice(0, 10));
                  setParticipant(null);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    void handleLookup();
                  }
                }}
                className="h-12 rounded-xl border-border bg-background text-base tracking-wide"
              />

              <p className="text-xs text-muted-foreground">
                Please enter the same mobile number used during event
                registration.
              </p>
            </div>

            <Button
              className="h-12 w-full rounded-xl text-sm font-semibold shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5"
              onClick={handleLookup}
              disabled={loading || mobile.length !== 10}
            >
              {loading ? (
                <Loader2 className="mr-2 size-4 animate-spin" />
              ) : (
                <Search className="mr-2 size-4" />
              )}
              {loading ? "Searching..." : "Find My Certificates"}
            </Button>
          </div>
        </div>

        {participant && (
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/5">
            <div className="border-b border-border bg-primary/5 p-6">
              <div className="flex items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Award className="size-6" />
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Welcome
                  </p>
                  <h2 className="text-xl font-bold text-foreground">
                    {participant.participantName}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Your available certificates
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 p-6">
              {!hasCertificates && (
                <div className="rounded-xl border border-dashed border-border bg-muted/30 px-4 py-8 text-center">
                  <Award className="mx-auto mb-3 size-8 text-muted-foreground" />
                  <p className="text-sm font-medium text-foreground">
                    No certificates available
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    There are currently no certificates available for your
                    registration.
                  </p>
                </div>
              )}

              {participant.eligibleCertificates.conference && (
                <div className="flex flex-col gap-4 rounded-xl border border-border bg-background p-5 transition-all hover:border-primary/50 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Award className="size-6" />
                    </div>

                    <div>
                      <p className="font-semibold text-foreground">
                        Conference Certificate
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Available for download
                      </p>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    className="h-10 rounded-lg"
                    onClick={() => handleDownload("CONFERENCE")}
                    disabled={downloading !== null}
                  >
                    {downloading === "CONFERENCE" ? (
                      <Loader2 className="mr-2 size-4 animate-spin" />
                    ) : (
                      <Download className="mr-2 size-4" />
                    )}
                    Download
                  </Button>
                </div>
              )}

              {participant.eligibleCertificates.workshop && (
                <div className="flex flex-col gap-4 rounded-xl border border-border bg-background p-5 transition-all hover:border-primary/50 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Award className="size-6" />
                    </div>

                    <div>
                      <p className="font-semibold text-foreground">
                        Workshop Certificate
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Available for download
                      </p>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    className="h-10 rounded-lg"
                    onClick={() => handleDownload("WORKSHOP")}
                    disabled={downloading !== null}
                  >
                    {downloading === "WORKSHOP" ? (
                      <Loader2 className="mr-2 size-4 animate-spin" />
                    ) : (
                      <Download className="mr-2 size-4" />
                    )}
                    Download
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="space-y-2 pt-2 text-center">
          <div className="mx-auto h-px w-16 bg-primary/40" />
          <p className="text-xs font-medium text-muted-foreground">
            Swarna Drushticon
          </p>
          <p className="text-[11px] text-muted-foreground">
            Certificate Management System
          </p>
        </div>
      </div>
    </main>
  );
}
