import "./styles/globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Manish Anuragi | IIoT, MES & Full-Stack Web Development Engineer",
  description:
    "Industrial IoT Engineer & NATS Apprentice at Verroc Engineering Plant 3. Specializing in Shopfloor Digitalization, VMES, Python Automation, and Full-Stack Web Applications.",
  keywords: [
    "Manish Anuragi",
    "Industrial IoT",
    "IIoT Engineer",
    "MES Engineer",
    "Verroc Engineering",
    "Full Stack Developer",
    "Next.js Portfolio",
    "Python Automation",
  ],
  authors: [{ name: "Manish Anuragi" }],
  openGraph: {
    title: "Manish Anuragi | IIoT & Full-Stack Engineer",
    description:
      "Bridging Physical Plant Hardware with Scalable Web Intelligence.",
    url: "https://man58ishportfolio.vercel.app/",
    siteName: "Manish Anuragi Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manish Anuragi | IIoT & Full-Stack Engineer",
    description:
      "Bridging physical shopfloor machines with high-performance web systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.className} min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased selection:bg-blue-600 selection:text-white transition-colors duration-200`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}