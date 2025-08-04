import Navbar from "@/components/Navbar";
import type { Metadata } from "next";
import { title } from "process";

export const metadata = {
  title: "Belajr Next.js",
  description: "Website latihan Next.js + TYpeScript",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="bg-gray-100 text-gray-900">
        <Navbar />
        {children}
      </body>
    </html>
  );
}