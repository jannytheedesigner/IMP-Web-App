import localFont from "next/font/local";
import { Providers } from "../components/providers";
import { catalogue } from "../lib/catalogue";
import "../src/index.css";

const bodyFont = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--font-body",
  display: "swap",
});

const displayFont = localFont({
  src: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2",
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: "Integrated Music Platform",
  description: "An offline journey into Malawian music and culture.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>
        <div id="root" data-catalogue-size={catalogue.tracks.length}>
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}