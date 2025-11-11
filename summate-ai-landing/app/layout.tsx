import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Summate AI — Audio to Notes",
  description: "Convert audio into text and concise summaries.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
