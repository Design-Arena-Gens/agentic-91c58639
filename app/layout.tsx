import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Monkey Street Shenanigans",
  description:
    "A lively cartoon animation of a confident monkey driver scolding a confused pedestrian on a neon-lit street night scene.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
