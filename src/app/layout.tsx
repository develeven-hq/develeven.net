import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { MotionProvider } from "@/components/ui/MotionPrimitives";

const googleSans = Google_Sans({
  subsets: ["latin"],
  variable: "--font-google-sans",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://develeven.net"),
  title: {
    default: "DevEleven - Independent Engineering Studio",
    template: "%s - DevEleven",
  },
  description:
    "Websites, software, and games built to work beautifully. We turn complex challenges into reliable digital products - from first sketch to the next release.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://develeven.net",
    siteName: "DevEleven",
    title: "DevEleven - Independent Engineering Studio",
    description:
      "Websites, software, and games built to work beautifully. We turn complex challenges into reliable digital products - from first sketch to the next release.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevEleven - Independent Engineering Studio",
    description:
      "Websites, software, and games built to work beautifully. We turn complex challenges into reliable digital products - from first sketch to the next release.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={googleSans.variable}>
      <head>
        <meta name="color-scheme" content="light" />
      </head>
      <body className="bg-dv-bg text-dv-text antialiased min-h-screen flex flex-col font-sans">
        <MotionProvider>
          <Navbar />
          <main className="flex-1 flex flex-col items-center w-full">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
