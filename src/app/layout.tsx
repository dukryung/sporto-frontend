import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BetSlip } from "@/components/betslip/bet-slip";
import { BetslipProvider } from "@/store/betslip";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SPORTO",
  description: "스포츠 베팅 사이트 프론트엔드 데모 (개인 학습용, 실제 베팅 없음)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <BetslipProvider>
            <Header />
            <div className="flex flex-1">
              <div className="flex min-w-0 flex-1 flex-col">
                <main className="flex-1">{children}</main>
                <Footer />
              </div>
              <BetSlip />
            </div>
          </BetslipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
