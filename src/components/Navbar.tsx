import { Coffee } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface NavbarProps {
  onSupportClick: () => void
}

export function Navbar({ onSupportClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-900/80 bg-[#0f0f0f]/80 backdrop-blur supports-[backdrop-filter]:bg-[#0f0f0f]/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="/" className="flex items-center gap-2.5 group" aria-label="ConvertX home">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl gradient-bg shadow-lg shadow-purple-500/30 transition-transform group-hover:scale-105">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M5 8 L12 4 L19 8 L19 16 L12 20 L5 16 Z" />
              <path d="M9 12 L15 12 M13 9 L16 12 L13 15" />
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tight">
            <span className="text-zinc-100">Convert</span>
            <span className="gradient-text">X</span>
          </span>
        </a>

        <Button variant="support" size="sm" onClick={onSupportClick}>
          <Coffee className="h-4 w-4" />
          <span>Support Me</span>
        </Button>
      </div>
    </header>
  )
}
