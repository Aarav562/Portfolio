import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";

/** One variable font for the whole site. Code samples use the system monospace, so nothing else is downloaded. */
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aarav D.C — AI Engineer",
  description:
    "AI Engineer building LLM apps, agentic RAG and retrieval evaluation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} antialiased`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
