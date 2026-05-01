import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

const BKASH_NUMBER = '01919142211'
const NAGAD_NUMBER = '01919142211'
const CONTACT_EMAIL = 'your-email@example.com'

function CopyRow({
  label,
  number,
  bgClass,
  logoText,
}: {
  label: string
  number: string
  bgClass: string
  logoText: string
}) {
  return (
    <div
      className={`flex flex-col gap-3 rounded-xl p-4 text-white shadow-lg ${bgClass}`}
    >
      <div className="text-xl font-bold tracking-tight">{logoText}</div>
      <p className="text-sm/relaxed text-white/90">{label}</p>
      <div className="flex flex-wrap items-center gap-2">
        <code className="rounded-md bg-black/20 px-3 py-2 font-mono text-lg tracking-wide">
          {number}
        </code>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="border-0 bg-white/20 text-white hover:bg-white/30"
          onClick={() => {
            void navigator.clipboard.writeText(number).then(
              () => toast.success('Number copied'),
              () => toast.error('Could not copy'),
            )
          }}
        >
          Copy number
        </Button>
      </div>
    </div>
  )
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#0f0f0f]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#"
          className="flex items-center gap-2 text-xl font-semibold tracking-tight text-white"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 text-sm font-bold text-white shadow-lg shadow-violet-900/40">
            CX
          </span>
          ConvertX
        </a>

        <Dialog>
          <DialogTrigger asChild>
            <Button
              type="button"
              size="sm"
              className="rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 font-semibold text-zinc-900 shadow-md shadow-orange-900/30 hover:from-amber-300 hover:via-orange-300 hover:to-amber-400"
            >
              ☕ Support Me
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md border-zinc-800 sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-xl">
                Support This Project ☕
              </DialogTitle>
              <DialogDescription className="text-base text-zinc-400">
                If ConvertX helped you, consider buying me a coffee!
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 pt-2">
              <CopyRow
                logoText="bKash"
                label="Send Money"
                number={BKASH_NUMBER}
                bgClass="bg-[#E2136E]"
              />
              <CopyRow
                logoText="Nagad"
                label="Send Money"
                number={NAGAD_NUMBER}
                bgClass="bg-[#F05829]"
              />
            </div>
            <p className="border-t border-zinc-800 pt-4 text-center text-sm text-zinc-500">
              After sending, you can email us at:{' '}
              <a
                className="text-violet-400 underline-offset-2 hover:underline"
                href={`mailto:${CONTACT_EMAIL}`}
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  )
}
