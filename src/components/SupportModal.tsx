import { useState } from "react";
import { Copy, Check, Mail } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface SupportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const BKASH_NUMBER = "01919142211";
const NAGAD_NUMBER = "01919142211";
const CONTACT_EMAIL = "support@convertx.app";

interface PaymentCardProps {
  brand: string;
  number: string;
  bg: string;
  tagline: string;
}

function PaymentCard({ brand, number, bg, tagline }: PaymentCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(number);
      setCopied(true);
      toast.success(`${brand} number copied`, {
        description: number,
      });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Couldn't copy to clipboard");
    }
  };

  return (
    <div
      className={cn(
        "relative flex flex-col gap-3 overflow-hidden rounded-2xl p-4 text-white shadow-lg"
      )}
      style={{ backgroundColor: bg }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-black/15 blur-2xl"
      />

      <div className="relative flex items-center justify-between">
        <span className="text-lg font-extrabold tracking-wide">{brand}</span>
        <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur">
          {tagline}
        </span>
      </div>

      <div className="relative">
        <p className="text-[11px] uppercase tracking-[0.2em] text-white/70">
          Send Money
        </p>
        <p className="font-mono text-xl font-bold tracking-wider">{number}</p>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 rounded-xl bg-white/15 px-3 py-2 text-sm font-semibold backdrop-blur transition-all hover:bg-white/25 active:scale-[0.98]"
        )}
      >
        {copied ? (
          <>
            <Check className="h-4 w-4" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" />
            Copy Number
          </>
        )}
      </button>
    </div>
  );
}

export function SupportModal({ open, onOpenChange }: SupportModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            Support This Project <span aria-hidden>☕</span>
          </DialogTitle>
          <DialogDescription>
            If ConvertX helped you, consider buying me a coffee!
          </DialogDescription>
        </DialogHeader>

        <div className="mt-1 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <PaymentCard
            brand="bKash"
            number={BKASH_NUMBER}
            bg="#E2136E"
            tagline="Send Money"
          />
          <PaymentCard
            brand="Nagad"
            number={NAGAD_NUMBER}
            bg="#F05829"
            tagline="Send Money"
          />
        </div>

        <div className="mt-2 rounded-xl border border-border/70 bg-secondary/40 p-3">
          <p className="flex items-start gap-2 text-xs text-muted-foreground">
            <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              After sending, you can email us at:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </span>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
