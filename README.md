# 도서 분석 대시보드

Supabase `books` 테이블의 가격과 평점을 분석하는 Next.js 대시보드입니다.

## 실행

1. `.env.example`을 `.env.local`로 복사하고 Supabase URL과 publishable 키를 입력합니다.
2. `npm install`
3. `npm run dev` 실행 후 http://localhost:3000 접속

## 구조

- `lib/books.ts`: 도서 조회 (5분 캐시)
- `lib/analytics.ts`: 필터와 집계 로직, 테스트는 `lib/analytics.test.ts`
- `components/`: 필터, 지표, 차트, TOP 목록

## 검사

`npm test`, `npm run lint`, `npm run build`
