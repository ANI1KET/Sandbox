import type { Metadata } from "next";

import "./globals.css";

import Header from "@/components/NavigationBar/header";
import { ThemeProvider } from "@/providers/theme.provider";

export const metadata: Metadata = {
  title: "Afno Property",
  description: "Your premier destination for property and rentals",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <Header>{children}</Header>
        </ThemeProvider>
      </body>
    </html>
  );
}
