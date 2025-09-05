import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FateScope App — Coming Soon",
  description: "We’re polishing the experience. Leave your email to get notified at launch.",
  robots: { index: false, follow: false }, // avoid indexing landing placeholder
  metadataBase: new URL("https://fatescope.app"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
