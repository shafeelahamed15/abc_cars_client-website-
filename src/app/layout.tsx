import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Headings + body: Plus Jakarta Sans.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ABC Cars — Luxury Event Cars in Tiruchirappalli (Trichy)",
  description:
    "ABC Cars — luxury car rental in Trichy for weddings, corporate events, VIP services, birthday parties and celebrations. Decorated, chauffeur-ready cars. Book on WhatsApp or call us.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
