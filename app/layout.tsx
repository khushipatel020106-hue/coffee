
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Phoenix Coffee Company | Where Flame Becomes Story",
  description:
    "Discover exceptional specialty coffee, remarkable producers, and unforgettable coffee experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
