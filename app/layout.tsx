import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "./@components/ThemeProvider";
import Header from "./@components/Header";
import ParticleField from "./@components/ParticleField";

export const metadata: Metadata = {
  title: "Faraz Rahimi",
  description: "Frontend Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <div className="relative isolate min-h-screen">
            <ParticleField />
            <Header />

            <div className="relative z-10">{children}</div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
