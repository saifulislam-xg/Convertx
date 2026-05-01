import { cva } from "class-variance-authority"

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5dff]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0f0f] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-[#7b4dff] to-[#4f8dff] text-white hover:opacity-90",
        secondary: "bg-[#1a1a1a] text-zinc-100 hover:bg-[#222222]",
        outline: "border border-[#2d2d2d] bg-transparent text-zinc-100 hover:bg-[#1b1b1b]",
        ghost: "text-zinc-300 hover:bg-[#1a1a1a] hover:text-white",
        support: "bg-gradient-to-r from-[#ffc44d] to-[#ff8b3d] text-[#2b1a00] hover:opacity-95",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 rounded-lg px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)
