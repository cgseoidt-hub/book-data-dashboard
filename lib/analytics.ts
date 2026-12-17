export type Book = {
  id: number;
  title: string;
  price: number;
  rating: number | null;
  detailUrl: string;
};

export type PriceRange = { min: number; max: number };
export type BookFilters = { price: PriceRange; ratings: number[] };

export const RATINGS = [1, 2, 3, 4, 5];
export const HIGH_RATING = 4;
const BAND_SIZE = 10;

const mean = (values: number[]) =>
  values.length ? values.reduce((sum, v) => sum + v, 0) / values.length : null;

const byTitle = (a: Book, b: Book) => a.title.localeCompare(b.title, "en");

const isHighRated = (book: Book) =>
  book.rating !== null && book.rating >= HIGH_RATING;

export function getPriceBounds(books: Book[]): PriceRange {
  if (!books.length) return { min: 0, max: 0 };
  const prices = books.map((b) => b.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

/** 빈 칸은 해당 방향의 전체 범위로 본다. 잘못된 범위면 null. */
export function parsePriceRange(
  minText: string,
  maxText: string,
  bounds: PriceRange,
): PriceRange | null {
  const min = minText.trim() === "" ? bounds.min : Number(minText);
  const max = maxText.trim() === "" ? bounds.max : Number(maxText);
  if (!Number.isFinite(min) || !Number.isFinite(max) || min < 0 || min > max) {
    return null;
  }
  return { min, max };
}

/** 가격은 양 끝값을 포함하고, 평점을 고르지 않으면 전체 평점을 뜻한다. */
export function filterBooks(books: Book[], { price, ratings }: BookFilters) {
  return books.filter(
    (b) =>
      b.price >= price.min &&
      b.price <= price.max &&
      (ratings.length === 0 ||
        (b.rating !== null && ratings.includes(b.rating))),
  );
}

export function getKpis(books: Book[]) {
  const rated = books.filter((b) => b.rating !== null);
  return {
    total: books.length,
    averageRating: mean(rated.map((b) => b.rating as number)),
    highRatedCount: rated.filter(isHighRated).length,
    highRatedRatio: mean(rated.map((b) => (isHighRated(b) ? 1 : 0))),
  };
}

/** 구간은 전체 가격 범위(bounds)로 고정해 필터를 바꿔도 축이 움직이지 않는다. */
export function getPriceBands(books: Book[], bounds: PriceRange) {
  const first = Math.floor(bounds.min / BAND_SIZE);
  const last = Math.floor(bounds.max / BAND_SIZE);
  return Array.from({ length: last - first + 1 }, (_, i) => {
    const band = first + i;
    return {
      from: band * BAND_SIZE,
      to: (band + 1) * BAND_SIZE,
      count: books.filter((b) => Math.floor(b.price / BAND_SIZE) === band)
        .length,
    };
  });
}

export function getAveragePriceByRating(books: Book[]) {
  return RATINGS.map((rating) => {
    const prices = books.filter((b) => b.rating === rating).map((b) => b.price);
    return { rating, count: prices.length, averagePrice: mean(prices) };
  });
}

export function getBestValue(books: Book[], limit = 10) {
  return books
    .filter(isHighRated)
    .sort(
      (a, b) =>
        a.price - b.price ||
        (b.rating as number) - (a.rating as number) ||
        byTitle(a, b),
    )
    .slice(0, limit);
}

export function getMostExpensive(books: Book[], limit = 10) {
  return [...books]
    .sort((a, b) => b.price - a.price || byTitle(a, b))
    .slice(0, limit);
}
