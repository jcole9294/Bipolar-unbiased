import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bipolar Unbiased — Evidence-Based Bipolar Disorder Resources",
  description:
    "Understanding bipolar disorder starts with understanding yourself. Evidence-based resources, real research, and personalized tools — built by someone who lives it.",
  openGraph: {
    title: "Bipolar Unbiased",
    description:
      "Evidence-based bipolar disorder resources, real research, and personalized tools.",
    type: "website",
  },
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
