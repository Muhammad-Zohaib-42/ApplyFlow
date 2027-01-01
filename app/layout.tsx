import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/components/StoreProvider"
import {ToastContainer} from "react-toastify"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // metadataBase: new URL("https://your-domain.com"),

  title: {
    default: "ApplyFlow — Your Job Search, Organized",
    template: "%s | ApplyFlow",
  },

  description:
    "Track your job applications, organize interviews, and prepare smarter with ApplyFlow.",

  applicationName: "ApplyFlow",

  keywords: [
    "ApplyFlow",
    "job application tracker",
    "job search organizer",
    "interview preparation",
    "job tracking",
  ],

  openGraph: {
    title: "ApplyFlow — Your Job Search, Organized",
    description:
      "Organize your job applications and prepare for your next opportunity.",
    siteName: "ApplyFlow",
    type: "website",
    // images: ["/opengraph-image.png"],
  },

  twitter: {
    card: "summary_large_image",
    title: "ApplyFlow — Your Job Search, Organized",
    description:
      "Organize your job applications and prepare for your next opportunity.",
    // images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StoreProvider>
          {children}
        </StoreProvider>
        <ToastContainer />
      </body>
    </html>
  );
}
