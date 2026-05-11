import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "とけいバトルアドベンチャー",
  description:
    "ちょっきょうのじかんをまなぶ、きょうりゅうとなかまたちのだんじょんバトル！",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "とけいバトル",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#e8f4fc",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="safe-pad antialiased">{children}</body>
    </html>
  );
}
