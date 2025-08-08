import type { Metadata } from "next";
import { Noto_Serif_JP } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const notoSerifJP = Noto_Serif_JP({ 
  subsets: ["latin"],
  weight: ['200', '300', '400', '500', '600', '700', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "ルネールクリニック - 美容皮膚科",
  description: "最新の美容医療技術と豊富な経験を持つ医師によるオーダーメイドの美容治療をご提供します",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={notoSerifJP.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
