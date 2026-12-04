import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DC Gym Andahuaylas | Entrena a tu manera",
  description:
    "Un gimnasio en Jr. Guillermo Caceres Tresierra 178, Andahuaylas 03701. Membresías desde S/ 7.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
