import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "lenis/dist/lenis.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";

const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans.woff2",
  weight: "200 800",
  variable: "--font-sans",
});

const oswald = localFont({
  src: "./fonts/oswald.woff2",
  weight: "400 700",
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "RaenTech | Enterprise Software Engineering & Digital Transformation",
  description: "RaenTech empowers global enterprises with cutting-edge software development, cloud infrastructure, AI architecture, and digital consultancy",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("h-full", "antialiased", jakarta.variable, oswald.variable, "font-sans")}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-[#121D50] selection:bg-[#0E33CB] selection:text-white"
      >
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
