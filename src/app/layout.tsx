import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daffa Wahid — Developer Portfolio",
  description: "Portofolio personal Daffa Wahid Sya’bani, web developer.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
