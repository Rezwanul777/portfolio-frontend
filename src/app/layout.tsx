import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Rezwanul Haque | Full-Stack Web Developer", template: "%s | Rezwanul Haque" },
  description: "Rezwanul Haque’s portfolio. Explore selected projects built with Next.js, React, TypeScript, and Node.js.",
  icons: "/icon.svg",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip" href="#main-content">Skip to content</a>{children}</body></html>;
}
