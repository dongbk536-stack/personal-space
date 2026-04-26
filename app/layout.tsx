import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dong Bokun | Statistics and Data Science Portfolio",
  description:
    "Personal portfolio for a statistics student focused on data analysis, machine learning, and research-driven quantitative work."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
