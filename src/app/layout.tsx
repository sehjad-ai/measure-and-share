import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { MeasurementProvider } from "@/hooks/useMeasurement";
import "./globals.css";

export const metadata: Metadata = { title: "Measure & Share", description: "Measure your foot from a photo and share the result." };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="mx-auto max-w-lg px-4 py-6">
          <MeasurementProvider>{children}</MeasurementProvider>
        </div>
      </body>
    </html>
  );
}
