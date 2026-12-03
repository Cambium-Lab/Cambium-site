import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer, Contact } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionProvider } from "@/components/motion";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Cambium Labs · Interrogez vos documents, obtenez la source",
    template: "%s · Cambium Labs",
  },
  description:
    "Un assistant IA branché sur vos cahiers des charges, registres, études et archives, complété par des bibliothèques réglementaires et scientifiques. Chaque réponse cite le passage exact dont elle vient. Hébergé en Europe, sans conservation de vos données.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <MotionProvider>
          <Header />
          {children}
          <Contact />
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
