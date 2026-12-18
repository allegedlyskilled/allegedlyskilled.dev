import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Aleo, Atkinson_Hyperlegible_Next } from "next/font/google";
import "./globals.css";

const display = Aleo({ subsets: ["latin"], variable: "--font-display" });
const body = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://allegedlyskilled.dev"),
  title: "Allegedly Skilled",
};

export const viewport: Viewport = { themeColor: "#0d121a" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
