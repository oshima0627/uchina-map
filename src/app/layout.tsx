import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";
import { Header, BottomNav } from "@/components/header";
import { AdSenseScript } from "@/components/ads/adsense-script";
import { ContentWithSideRails } from "@/components/ads/side-affiliate-rails";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "うちなー子連れマップ｜沖縄の子連れOKスポット",
    template: "%s｜うちなー子連れマップ",
  },
  description:
    "沖縄県内の「子連れで安心して行ける場所」が、親目線の本当に欲しい情報付きで見つかるWebアプリ。授乳室・ベビーカー可・雨OKなど、必要な設備で絞り込めます。",
  keywords: ["沖縄", "子連れ", "お出かけ", "授乳室", "ベビーカー", "公園", "雨の日"],
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon-192.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon-192.svg" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "うちなー子連れマップ",
  },
  openGraph: {
    title: "うちなー子連れマップ",
    description:
      "沖縄の子連れOKスポットが、設備フィルタと地図で見つかる。",
    url: SITE_URL,
    siteName: "うちなー子連れマップ",
    type: "website",
    locale: "ja_JP",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "うちなー子連れマップ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "うちなー子連れマップ",
    description:
      "沖縄の子連れOKスポットが、設備フィルタと地図で見つかる。",
    images: [DEFAULT_OG_IMAGE],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#3DB8C9",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&family=Inter:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <ContentWithSideRails>{children}</ContentWithSideRails>
        </main>
        <BottomNav />
        <footer className="border-t border-border pt-6 pb-28 md:pb-6 mt-12">
          <div className="site-container px-4 flex flex-col gap-3 text-xs text-charcoal/75">
            <span className="block w-full text-center">
              © 2026 うちなー子連れマップ — 沖縄の親子が、もっと自由にお出かけできるように。
            </span>
            <div className="flex md:justify-end">
              <div className="shrink-0 flex items-center gap-4">
                <Link href="/about" className="hover:text-charcoal hover:underline">
                  このサイトについて
                </Link>
                <Link href="/privacy" className="hover:text-charcoal hover:underline">
                  プライバシーポリシー
                </Link>
              </div>
            </div>
          </div>
        </footer>
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "7720cfaf118644229c48e9d586355283"}'
          strategy="afterInteractive"
        />
        <AdSenseScript />
      </body>
    </html>
  );
}
