import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "./_components/ThemeProvider";
import Header from "./_components/Header";
import ParticleField from "./_components/ParticleField";

export const metadata: Metadata = {
  title: "Faraz Rahimi",
  description: "Frontend Developer Portfolio",
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <div className="relative isolate min-h-screen">
            <ParticleField />
            <Header />

            <div className="relative z-10">
              {children}
              {modal}
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
