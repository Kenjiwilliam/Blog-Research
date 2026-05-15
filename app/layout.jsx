import "./globals.css";

export const metadata = {
  title: "Research Portfolio Blog",
  description:
    "A premium bilingual academic research blog portfolio for student projects, finance explainers, and scholarship-ready writing.",
  keywords: [
    "research blog",
    "student portfolio",
    "academic portfolio",
    "Gotrade",
    "PTP",
    "2FA",
    "options",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="bg-ink font-sans text-slate-50 antialiased">{children}</body>
    </html>
  );
}
