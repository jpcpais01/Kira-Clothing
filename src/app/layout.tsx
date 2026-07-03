import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart/cart-provider";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://kira-clothing.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kira — Moda contemporânea",
    template: "%s · Kira",
  },
  description:
    "Kira é uma marca de moda contemporânea. Peças pensadas com cuidado, materiais de qualidade e um estilo atemporal para o quotidiano.",
  keywords: ["Kira", "moda", "roupa", "loja online", "moda portuguesa", "vestuário"],
  openGraph: {
    title: "Kira — Moda contemporânea",
    description:
      "Peças pensadas com cuidado, materiais de qualidade e um estilo atemporal para o quotidiano.",
    url: siteUrl,
    siteName: "Kira",
    locale: "pt_PT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kira — Moda contemporânea",
    description:
      "Peças pensadas com cuidado, materiais de qualidade e um estilo atemporal para o quotidiano.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-PT"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <CartProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
