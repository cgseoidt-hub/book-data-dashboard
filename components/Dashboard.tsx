"use client";

import { useState } from "react";
import {
  filterBooks,
  getBestValue,
  getMostExpensive,
  getPriceBounds,
  parsePriceRange,
  type Book,
} from "@/lib/analytics";
import { Filters } from "./Filters";
import { KpiCards } from "./KpiCards";
import { PriceHistogram } from "./PriceHistogram";
import { RatingPriceChart } from "./RatingPriceChart";
import { TopList } from "./TopList";

export function Dashboard({ books }: { books: Book[] }) {
  const bounds = getPriceBounds(books);
  const initialPrice = {
    minText: String(bounds.min),
    maxText: String(bounds.max),
    range: bounds,
    error: false,
  };
  const [price, setPrice] = useState(initialPrice);
  const [ratings, setRatings] = useState<number[]>([]);

  const filtered = filterBooks(books, { price: price.range, ratings });
  const noResults = "조건에 맞는 도서가 없습니다.";

  function changePrice(minText: string, maxText: string) {
    const range = parsePriceRange(minText, maxText, bounds);
    // 잘못된 값을 입력하는 동안에는 직전의 유효한 범위를 유지한다.
    setPrice((previous) => ({
      minText,
      maxText,
      range: range ?? previous.range,
      error: range === null,
    }));
  }

  return (
    <>
      <p role="status" className="mt-1 text-muted">
        전체 {books.length}권 중 {filtered.length}권 표시
      </p>
      <div className="mt-6 space-y-4">
        <Filters
          bounds={bounds}
          minText={price.minText}
          maxText={price.maxText}
          priceError={price.error}
          ratings={ratings}
          onPriceChange={changePrice}
          onRatingsChange={setRatings}
          onReset={() => {
            setPrice(initialPrice);
            setRatings([]);
          }}
        />
        <KpiCards books={filtered} />
        <div className="grid gap-4 lg:grid-cols-2">
          <PriceHistogram books={filtered} bounds={bounds} />
          <RatingPriceChart books={filtered} />
          <TopList
            title="가성비 TOP 10"
            description="평점 4점 이상 도서를 가격이 낮은 순으로 보여줍니다."
            books={getBestValue(filtered)}
            emptyMessage={
              filtered.length === 0
                ? noResults
                : "현재 조건에 평점 4점 이상인 도서가 없습니다."
            }
          />
          <TopList
            title="최고가 TOP 10"
            description="가격이 높은 순으로 보여줍니다."
            books={getMostExpensive(filtered)}
            emptyMessage={noResults}
          />
        </div>
      </div>
    </>
  );
}
