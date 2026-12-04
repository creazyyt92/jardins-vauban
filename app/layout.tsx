import type { Metadata } from "next";
import { Geist_Mono, Huninn } from "next/font/google";
import "./globals.css";

const huninn = Huninn({
  weight: "400",
  variable: "--font-huninn",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Les Jardins de Vauban | Appartements neufs à Bordeaux",
  description: "Découvrez les appartements neufs des Jardins de Vauban à Bordeaux.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${huninn.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
