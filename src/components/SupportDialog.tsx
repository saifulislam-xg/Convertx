import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const BKASH_NUMBER = '01919142211'
const NAGAD_NUMBER = '01919142211'
const SUPPORT_EMAIL = 'support@convertx.app'

function CopyRow({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          {label}
        </p>
        <p className="font-mono text-lg font-semibold text-white">{value}</p>
      </div>
      <Button
        type="button"
        size="sm"
        variant="secondary"
        className="shrink-0 border-white/20 bg-white/10 text-white hover:bg-white/20"
        onClick={copy}
      >
        {copied ? (
          <>
            <Check className="h-4 w-4" />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" />
            Copy number
          </>
        )}
      </Button>
    </div>
  )
}

export function SupportDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="bg-gradient-to-r from-amber-200 to-orange-300 bg-clip-text text-transparent">
            Support This Project ☕
          </DialogTitle>
          <DialogDescription className="text-base text-neutral-300">
            If ConvertX helped you, consider buying me a coffee!
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 pt-2">
          <div
            className="rounded-xl p-5 text-white shadow-lg"
            style={{ backgroundColor: '#E2136E' }}
          >
            <p className="text-2xl font-bold tracking-tight">bKash</p>
            <CopyRow value={BKASH_NUMBER} label="Send Money" />
          </div>

          <div
            className="rounded-xl p-5 text-white shadow-lg"
            style={{ backgroundColor: '#F05829' }}
          >
            <p className="text-2xl font-bold tracking-tight">Nagad</p>
            <CopyRow value={NAGAD_NUMBER} label="Send Money" />
          </div>
        </div>

        <p className="border-t border-neutral-800 pt-4 text-center text-sm text-neutral-500">
          After sending, you can email us at:{' '}
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="text-violet-400 underline-offset-2 hover:underline"
          >
            {SUPPORT_EMAIL}
          </a>
        </p>
      </DialogContent>
    </Dialog>
  )
}
