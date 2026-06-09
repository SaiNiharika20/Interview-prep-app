import type { Metadata } from "next";
import "./globals.css";

import Navbar from "../components/Navbar";
import { ProgressProvider } from "../context/ProgressContext";

export const metadata: Metadata = {
  title: "Interview Preparation Platform",
  description: "Practice DSA and Core Subjects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ProgressProvider>
          <Navbar />
          {children}
        </ProgressProvider>
      </body>
    </html>
  );
}