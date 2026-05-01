import { Toaster } from "sonner"

export function AppToaster() {
  return (
    <Toaster
      richColors
      position="top-right"
      toastOptions={{
        style: {
          background: "#161616",
          border: "1px solid rgba(120,120,120,0.35)",
          color: "#f4f4f5",
        },
      }}
    />
  )
}
