import type { ReactNode } from "react";
import { layGrotesk } from "@/common/font";
import { siteUrl } from "@/common/site";
import { isLocale, locales } from "@/features/i18n/locales";
import { cn } from "@/lib/cn";
import { Analytics } from "@vercel/analytics/next";
import { notFound } from "next/navigation";
import "@/common/globals.css";

export const metadata = { metadataBase: new URL(siteUrl) };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} className="no-scrollbar bg-ground text-white">
      <body className={cn(layGrotesk.className, "antialiased select-none")}>
        {children}
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
