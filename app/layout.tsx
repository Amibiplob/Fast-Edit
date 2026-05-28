import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fast Edit || Grammar Checker",
  description:
    "Free AI-powered grammar, spelling, summarizer and translator. No sign-up needed.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
