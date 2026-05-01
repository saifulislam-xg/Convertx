import { toast } from "sonner"

type ToastVariant = "default" | "destructive"

type ToastParams = {
  title: string
  description?: string
  variant?: ToastVariant
}

export function useToast() {
  return {
    toast: ({ title, description, variant = "default" }: ToastParams) => {
      if (variant === "destructive") {
        toast.error(title, { description })
        return
      }

      toast.success(title, { description })
    },
  }
}
