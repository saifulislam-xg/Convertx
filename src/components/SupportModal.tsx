import { useState } from 'react'
import { Copy, Check, Mail } from 'lucide-react'
import { Dialog } from '@/components/ui/Dialog'
import { useToast } from '@/components/ui/Toast'
import { cn } from '@/lib/utils'

interface SupportModalProps {
  open: boolean
  onClose: () => void
}

const BKASH_NUMBER = '01919142211'
const NAGAD_NUMBER = '01919142211'
const SUPPORT_EMAIL = 'support@convertx.app'

export function SupportModal({ open, onClose }: SupportModalProps) {
  return (
    <Dialog open={open} onClose={onClose} ariaLabel="Support ConvertX" className="max-w-lg">
      <div className="p-6 sm:p-8">
        <div className="pr-10">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
            Support This Project ☕
          </h2>
          <p className="mt-1.5 text-sm text-zinc-400">
            If ConvertX helped you, consider buying me a coffee!
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <PaymentCard
            brand="bKash"
            number={BKASH_NUMBER}
            label="Send Money"
            bgClassName="bg-[#E2136E]"
          />
          <PaymentCard
            brand="Nagad"
            number={NAGAD_NUMBER}
            label="Send Money"
            bgClassName="bg-[#F05829]"
          />
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
          <p className="text-sm text-zinc-300">
            After sending, you can email us at:{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="font-medium gradient-text underline-offset-4 hover:underline"
            >
              {SUPPORT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </Dialog>
  )
}

interface PaymentCardProps {
  brand: string
  number: string
  label: string
  bgClassName: string
}

function PaymentCard({ brand, number, label, bgClassName }: PaymentCardProps) {
  const [copied, setCopied] = useState(false)
  const toast = useToast()

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(number)
      setCopied(true)
      toast.success(`${brand} number copied`, number)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      toast.error('Could not copy', 'Please copy the number manually.')
    }
  }

  return (
    <div
      className={cn(
        'relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl p-4 text-white shadow-lg shadow-black/30',
        bgClassName,
      )}
    >
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10 blur-2xl" />

      <div className="relative flex items-center justify-between">
        <span className="text-lg font-extrabold tracking-tight">{brand}</span>
        <span className="rounded-md bg-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
          {label}
        </span>
      </div>

      <div className="relative">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/80">
          Number
        </p>
        <p className="mt-0.5 font-mono text-lg font-bold tracking-wide tabular-nums">
          {number}
        </p>
      </div>

      <button
        type="button"
        onClick={onCopy}
        className="relative inline-flex items-center justify-center gap-2 rounded-lg bg-white/15 px-3 py-2 text-sm font-medium text-white backdrop-blur transition hover:bg-white/25 cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" />
            Copy number
          </>
        )}
      </button>
    </div>
  )
}
