import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "./@components/ThemeProvider";
import Header from "./@components/Header";

export const metadata: Metadata = {
  title: "Faraz Rahimi",
  description: "Frontend Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Header />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
