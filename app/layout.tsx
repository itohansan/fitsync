import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/navbar";
import { ClerkProvider } from "@clerk/nextjs";
import ReactQueryProvider from "@/components/react-query-client-provider";
import { Toaster } from "react-hot-toast";
import Footer from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FitSync | AI Workout Plans",
  description:
    "Generate a weekly workout plan with AI, based on your goals, equipment and injuries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased `}
        >
          <ReactQueryProvider>
            <NavBar />
            <div className="min-h-screen ">{children}</div>
            <Footer />
            <Toaster position="top-center" />
          </ReactQueryProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
//  <div className="min-h-screen bg-blue-200 text-black">{children}</div>;
