import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ali & Zara | Dawat e Walima",
  description:
    "You are warmly invited to the Dawat e Walima of Ali and Zara on 15 June 2027 in Sample City.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="sealed">{children}</body>
    </html>
  );
}
