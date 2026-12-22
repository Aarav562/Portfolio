import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

/** One variable font for the whole site. Code samples use the system monospace, so nothing else is downloaded. */
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

const title = `${profile.name}, ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title,
  description: `${profile.statement} Projects in agentic RAG, hybrid search and LLM evaluation, with their results.`,
  authors: [{ name: profile.name, url: profile.url }],
  alternates: { canonical: "/" },
  // The image itself is src/app/opengraph-image.png, which Next.js adds to these tags.
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title,
    description: profile.statement,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.url,
  jobTitle: profile.role,
  description: profile.statement,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Vignan's Foundation for Science, Technology & Research",
  },
  knowsAbout: ["Retrieval-augmented generation", "Information retrieval", "LLM evaluation"],
  sameAs: [profile.github, profile.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${instrumentSans.variable} antialiased`}>
      <body className="min-h-screen">
        <a
          href="#projects"
          className="fixed top-2 left-2 z-60 -translate-y-20 rounded-md bg-fg px-4 py-2.5 font-medium text-bg focus:translate-y-0"
        >
          Skip to projects
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
