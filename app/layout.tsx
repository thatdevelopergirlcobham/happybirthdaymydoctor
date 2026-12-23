import type { Metadata, Viewport } from "next";
import { Figtree, IM_Fell_Double_Pica, Reenie_Beanie } from "next/font/google";
import "./globals.css";

const fell = IM_Fell_Double_Pica({
  variable: "--font-fell",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const pen = Reenie_Beanie({
  variable: "--font-pen",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "For Mary, on her 20th",
  description: "A birthday, a letter and a little museum of us. From Dawn.",
  // This is personal: keep it out of search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#2a0814",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fell.variable} ${figtree.variable} ${pen.variable} antialiased`}
    >
      <body>
        <noscript>
          <style>{`[data-opening]{display:none!important}html{overflow:auto!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
