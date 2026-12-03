import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alazar Ayele — Software Engineer",
  description:
    "Portfolio of Alazar Ayele, a Software Engineer building scalable digital products across backend, frontend, and mobile development.",
  keywords: [
    "Alazar Ayele",
    "Software Engineer",
    "Go",
    "Golang",
    "Next.js",
    "React",
    "React Native",
    "Expo",
    "TypeScript",
    "SaaS Architecture",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${geistMono.variable} dark antialiased`}
    >
      <body className="min-h-screen bg-[#08090D] text-white font-sans selection:bg-[#173B70] selection:text-white">
        {children}
      </body>
    </html>
  );
}
