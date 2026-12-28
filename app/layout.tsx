import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "",
  description: "",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html>
      <body className="h-screen w-screen">{children}</body>
    </html>
  );
}
