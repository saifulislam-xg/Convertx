import { FORMATS, type FormatKey } from "./formats";

export function buildOutputFilename(originalName: string, target: FormatKey): string {
  const dot = originalName.lastIndexOf(".");
  const base = dot > 0 ? originalName.slice(0, dot) : originalName;
  return `${base}.${FORMATS[target].ext}`;
}

export async function simulateConvert(
  file: File,
  target: FormatKey,
  onProgress: (pct: number) => void
): Promise<{ blob: Blob; filename: string }> {
  const totalDuration = Math.min(
    3500,
    Math.max(1600, 800 + file.size / (1024 * 200))
  );
  const start = performance.now();

  await new Promise<void>((resolve) => {
    const tick = () => {
      const elapsed = performance.now() - start;
      const raw = Math.min(1, elapsed / totalDuration);
      const eased = 1 - Math.pow(1 - raw, 2);
      const pct = Math.min(99, Math.round(eased * 100));
      onProgress(pct);
      if (raw >= 1) {
        resolve();
      } else {
        requestAnimationFrame(tick);
      }
    };
    requestAnimationFrame(tick);
  });

  const meta = FORMATS[target];
  const filename = buildOutputFilename(file.name, target);

  const banner = `ConvertX Demo Output\n=====================\nThis is a simulated conversion for UI demonstration purposes.\n\nOriginal file: ${file.name}\nOriginal size: ${file.size} bytes\nTarget format: ${meta.label} (.${meta.ext})\nMIME: ${meta.mime}\nGenerated: ${new Date().toISOString()}\n`;

  const blob = new Blob([banner], { type: meta.mime || "application/octet-stream" });

  onProgress(100);

  return { blob, filename };
}

export function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
