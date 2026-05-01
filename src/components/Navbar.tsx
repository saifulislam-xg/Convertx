import { Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  onSupportClick: () => void;
}

export function Navbar({ onSupportClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-[#0f0f0f]/80 backdrop-blur-xl supports-[backdrop-filter]:bg-[#0f0f0f]/60">
      <div className="container flex h-16 items-center justify-between">
        <a href="/" className="flex items-center gap-2.5 group">
          <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 shadow-lg shadow-purple-500/30 transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 10h7a4 4 0 0 1 0 8h-3" />
              <path d="m10 21-3-3 3-3" />
              <path d="M17 14h-7a4 4 0 0 1 0-8h3" />
              <path d="m14 3 3 3-3 3" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight">
              Convert<span className="gradient-text">X</span>
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:inline">
              Universal converter
            </span>
          </div>
        </a>

        <Button
          variant="support"
          size="sm"
          onClick={onSupportClick}
          className="gap-1.5"
        >
          <Coffee className="h-4 w-4" />
          <span>Support Me</span>
        </Button>
      </div>
    </header>
  );
}
