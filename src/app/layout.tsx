import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Providers } from "@/components/providers";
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
  title: {
    default: "NexusERP",
    template: "%s | NexusERP",
  },
  description:
    "Modern enterprise-grade ERP system for managing business operations, inventory, sales, purchasing, employees, and finance.",
  keywords: ["ERP", "business", "inventory", "accounting", "management"],
  authors: [{ name: "NexusERP" }],
  creator: "NexusERP",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster
            position="bottom-right"
            richColors
            closeButton
            toastOptions={{
              classNames: {
                error: "bg-destructive text-destructive-foreground",
                success: "bg-emerald-600 text-white",
                warning: "bg-amber-600 text-white",
                info: "bg-blue-600 text-white",
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
