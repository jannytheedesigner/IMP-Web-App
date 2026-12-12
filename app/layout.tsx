import localFont from "next/font/local";
import { Providers } from "../components/providers";
import { catalogue } from "../lib/catalogue";
import "../src/index.css";

const bodyFont = localFont({
  src: [
    { path: "../font/mont/Mont-Thin.otf", weight: "100", style: "normal" },
    { path: "../font/mont/Mont-ThinItalic.otf", weight: "100", style: "italic" },
    { path: "../font/mont/Mont-ExtraLight.otf", weight: "200", style: "normal" },
    { path: "../font/mont/Mont-ExtraLightItalic.otf", weight: "200", style: "italic" },
    { path: "../font/mont/Mont-Hairline.otf", weight: "300", style: "normal" },
    { path: "../font/mont/Mont-HairlineItalic.otf", weight: "300", style: "italic" },
    { path: "../font/mont/Mont-Light.otf", weight: "400", style: "normal" },
    { path: "../font/mont/Mont-LightItalic.otf", weight: "400", style: "italic" },
    { path: "../font/mont/Mont-Book.otf", weight: "500", style: "normal" },
    { path: "../font/mont/Mont-BookItalic.otf", weight: "500", style: "italic" },
    { path: "../font/mont/Mont-Regular.otf", weight: "600", style: "normal" },
    { path: "../font/mont/Mont-RegularItalic.otf", weight: "600", style: "italic" },
    { path: "../font/mont/Mont-SemiBold.otf", weight: "700", style: "normal" },
    { path: "../font/mont/Mont-SemiBoldItalic.otf", weight: "700", style: "italic" },
    { path: "../font/mont/Mont-Bold.otf", weight: "800", style: "normal" },
    { path: "../font/mont/Mont-BoldItalic.otf", weight: "800", style: "italic" },
    { path: "../font/mont/Mont-Heavy.otf", weight: "900", style: "normal" },
    { path: "../font/mont/Mont-HeavyItalic.otf", weight: "900", style: "italic" },
    { path: "../font/mont/Mont-Black.otf", weight: "950", style: "normal" },
    { path: "../font/mont/Mont-BlackItalic.otf", weight: "950", style: "italic" },
  ],
  variable: "--font-body",
  display: "swap",
});

const displayFont = localFont({
  src: "../font/laroka-display-font/laroka.otf",
  variable: "--font-display",
  display: "swap",
  weight: "400",
});

export const metadata = {
  title: "Integrated Music Platform",
  description: "Discover Malawian music, artists and culture with the Integrated Music Platform.",
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", type: "image/x-icon" },
      { url: "/favicon.png?v=2", type: "image/png", sizes: "96x96" },
      { url: "/pwa-icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/pwa-icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/pwa-icon-192.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>
        <div id="root" data-catalogue-size={catalogue.tracks.length}>
          <div className="viewport-stage">
            <div className="app-shell-anchor">
              <Providers>{children}</Providers>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
