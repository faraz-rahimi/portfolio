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
      <head>
        <meta
          name="description"
          content="Explore the portfolio of Faraz Rahimi, a Frontend Developer specializing in React, Next.js, JavaScript, TypeScript, and Tailwind CSS. Discover my projects, skills, and web development journey."
        />
        <meta
          name="google-site-verification"
          content="rBzWf6lz-iukbvUPhwC8bOH4SLUZ5lETa2GChJWn5Nc"
        />
      </head>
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
