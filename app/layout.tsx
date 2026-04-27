import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Made by NIL. — Las primeras Mochi Cookies de Argentina",
  description:
    "Cookie artesanal rellena de mochi. Una experiencia única en cada mordida.",
  icons: { icon: "/IsologoBeige.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/ked8csu.css" />
      </head>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
