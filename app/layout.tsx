import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import SplashScreen from "./components/SplashScreen";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Adil Jeddi Radja — Portfolio",
  description: "Full-stack developer building web platforms, APIs, and mobile apps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans grain">
        <SplashScreen />
        {children}
      </body>
    </html>
  );
}
