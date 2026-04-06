import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ScreenVault — The DOOH Marketplace",
  description:
    "Turn any screen into a revenue-generating asset. The marketplace connecting screen owners with advertisers.",
  keywords: ["DOOH", "digital signage", "advertising", "marketplace", "screens"],
  openGraph: {
    title: "ScreenVault — The DOOH Marketplace",
    description: "Turn any screen into a revenue-generating asset.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-bg-primary text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
