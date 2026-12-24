import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteNavbar } from "../components/navbar";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import './globals.css'
import { Providers } from "@/components/provider";
import { SiteFooter } from "@/components/footer";
import { TooltipProvider } from "@/components/ui/tooltip";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});


export const metadata: Metadata = {
  title: "ChainExplorer",
  description: "Shows the price and blocks mined on different blockchains",
  icons: {
    icon: "./icon.svg"
  }
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={`${geistSans.variable} ${geistMono.variable} font-poppins min-h-screen dark:bg-[#161616]`}>
          <Providers>
            <TooltipProvider>
            <div className="flex min-h-screen flex-col">
              <SiteNavbar />
              <div className="flex-1">{children}</div>
              <SiteFooter />
            </div>
            </TooltipProvider>
          </Providers>
      </body>
    </html>
  );
}
