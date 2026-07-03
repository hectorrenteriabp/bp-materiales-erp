import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";
import { getUsuario } from "@/lib/auth";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BP Materiales & Planeación",
  description:
    "Berries Paradise · Control de materiales, MRP, planeación e inventarios.",
};

export const viewport: Viewport = {
  themeColor: "#6b1fa2",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const usuario = await getUsuario();
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        {usuario ? (
          <AppShell usuario={usuario}>{children}</AppShell>
        ) : (
          <div className="min-h-full">{children}</div>
        )}
      </body>
    </html>
  );
}
