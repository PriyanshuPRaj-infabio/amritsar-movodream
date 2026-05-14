import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amritsar Through the Eyes of Movodream",
  description: "Experience Amritsar like never before - a cinematic journey through the soul of Punjab, reimagined by Movodream.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-background text-text font-body">
        {children}
        <div className="grain"></div>
      </body>
    </html>
  );
}
