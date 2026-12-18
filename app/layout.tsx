import type { Metadata, Viewport } from "next";
import "./globals.css";
import { body, head } from "@/lib/fonts";
import { CRMProvider } from "@/lib/store";

export const metadata: Metadata = { title: { default: "TNR Case Manager", template: "%s | TNR Case Manager" }, description: "Case management for TNR Law Associates.", robots: { index: false, follow: false }, manifest: "/site.webmanifest", icons: { icon: [{ url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }, { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" }], apple: "/apple-touch-icon.png" } };
export const viewport: Viewport = { themeColor: "#4A2430" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full">
        <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:p-3">Skip to content</a>
        <CRMProvider>{children}</CRMProvider>
      </body>
    </html>
  );
}
