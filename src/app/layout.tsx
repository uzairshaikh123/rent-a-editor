import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ScrollManager } from "@/components/layout/scroll-manager";
import { AuthProvider } from "@/providers/auth-provider";
import { ChatSocketProvider } from "@/providers/chat-socket-provider";
import { QueryProvider } from "@/providers/query-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rent a Editor — Hire Verified Video Editors",
  description:
    "Connect with skilled mobile editors for Reels, Shorts, YouTube videos, podcasts, gaming edits, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <QueryProvider>
          <AuthProvider>
            <ChatSocketProvider>
              <ScrollManager />
              {children}
            </ChatSocketProvider>
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
