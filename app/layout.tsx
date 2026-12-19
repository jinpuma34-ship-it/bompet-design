import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "봄펫 디자인 문서",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
