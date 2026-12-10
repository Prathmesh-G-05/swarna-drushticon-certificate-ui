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
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-10">
      <div className="w-full max-w-xl space-y-6">
        <div className="text-center">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Award className="size-8" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            Certificate Portal
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Enter your registered mobile number to find and download your
            certificates.
          </p>
        </div>

        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="mobile" className="text-sm font-medium">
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
              />
            </div>

            <Button
              className="w-full"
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
          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <h2 className="text-lg font-semibold">
              Hello, {participant.participantName}
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Your available certificates
            </p>

            {!hasCertificates && (
              <p className="mt-4 text-sm text-muted-foreground">
                No certificates are currently available.
              </p>
            )}

            <div className="mt-5 space-y-3">
              {participant.eligibleCertificates.conference && (
                <div className="flex items-center justify-between gap-3 rounded-lg border p-4">
                  <div>
                    <p className="font-medium">Conference Certificate</p>
                    <p className="text-xs text-muted-foreground">
                      Available for download
                    </p>
                  </div>

                  <Button
                    size="sm"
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
                <div className="flex items-center justify-between gap-3 rounded-lg border p-4">
                  <div>
                    <p className="font-medium">Workshop Certificate</p>
                    <p className="text-xs text-muted-foreground">
                      Available for download
                    </p>
                  </div>

                  <Button
                    size="sm"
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

        <p className="text-center text-xs text-muted-foreground">
          Swarna Drushticon · Certificate Management System
        </p>
      </div>
    </main>
  );
}
