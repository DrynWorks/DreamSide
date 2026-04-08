import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://dreamside.club"),
  title: {
    default: "DreamSide Club",
    template: "%s | DreamSide Club",
  },
  description:
    "Streetwear, arte e cultura com energia underground. DreamSide Club apresenta drops, editoriais e comunidade.",
  applicationName: "DreamSide Club",
  keywords: [
    "dreamside club",
    "streetwear",
    "moda urbana",
    "arte",
    "cultura",
    "drops",
  ],
  openGraph: {
    title: "DreamSide Club",
    description:
      "Streetwear, arte e cultura com energia underground. Explore os drops e o universo visual da marca.",
    url: "https://dreamside.club",
    siteName: "DreamSide Club",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DreamSide Club",
    description:
      "Streetwear, arte e cultura com energia underground. Explore os drops e o universo visual da marca.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        {children}
      </body>
    </html>
  );
}
