import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "도서 분석 대시보드",
  description: "도서 가격과 평점 분포, TOP 목록을 살펴보는 대시보드",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="antialiased">
      <body>
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <h1 className="text-2xl font-semibold">도서 분석 대시보드</h1>
          {children}
        </main>
      </body>
    </html>
  );
}
