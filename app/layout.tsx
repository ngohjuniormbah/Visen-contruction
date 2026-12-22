import type { Metadata } from "next";
import "@fontsource-variable/instrument-sans/wght.css";
import "@fontsource/alata/latin-400.css";
import "@fontsource/red-hat-mono/latin-500.css";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "Visen Construction", template: "%s | Visen Construction" },
  description:
    "Commercial contracting, structural concrete and steel, and integrated design-build across the Pacific Northwest.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
