import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DC Gym Andahuaylas | Entrena a tu manera",
  description:
    "Entrena con propósito en DC Gym Andahuaylas. Conoce nuestros servicios, explora los planes y encuentra tu espacio para crecer.",
  openGraph: {
    title: "DC Gym Andahuaylas | Entrena a tu manera",
    description:
      "Fuerza, energía y comunidad en Andahuaylas. Encuentra tu forma de entrenar en DC Gym.",
    locale: "es_PE",
    type: "website",
  },
  icons: {
    icon: [{ url: "/images/dc-gym-logo.jpg", type: "image/jpeg" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
