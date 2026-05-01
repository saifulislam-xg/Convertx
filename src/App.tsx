import { useCallback, useState } from "react";
import { Toaster, toast } from "sonner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DropZone } from "@/components/DropZone";
import { ConvertPanel } from "@/components/ConvertPanel";
import { SupportModal } from "@/components/SupportModal";
import { detectFormat, type FormatKey, CONVERSIONS } from "@/lib/formats";

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [source, setSource] = useState<FormatKey | null>(null);
  const [supportOpen, setSupportOpen] = useState(false);

  const handleFile = useCallback((f: File) => {
    const detected = detectFormat(f);
    if (!detected || CONVERSIONS[detected].length === 0) {
      toast.error("Unsupported file type", {
        description: detected
          ? `${detected} files are not supported as input yet.`
          : "We couldn't detect this file's format.",
      });
      return;
    }
    setFile(f);
    setSource(detected);
    toast.success("File ready", {
      description: `Detected ${detected} • ${f.name}`,
    });
  }, []);

  const handleReset = useCallback(() => {
    setFile(null);
    setSource(null);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar onSupportClick={() => setSupportOpen(true)} />

      <main className="container flex-1 py-10 sm:py-16">
        {file && source ? (
          <ConvertPanel file={file} source={source} onReset={handleReset} />
        ) : (
          <DropZone onFile={handleFile} />
        )}
      </main>

      <Footer />

      <SupportModal open={supportOpen} onOpenChange={setSupportOpen} />

      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: "rgba(20, 20, 20, 0.95)",
            border: "1px solid rgba(255,255,255,0.08)",
            color: "white",
            backdropFilter: "blur(8px)",
          },
        }}
      />
    </div>
  );
}
