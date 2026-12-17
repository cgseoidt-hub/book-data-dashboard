import { describe, expect, it } from "vitest";
import {
  filterBooks,
  getAveragePriceByRating,
  getBestValue,
  getKpis,
  getMostExpensive,
  getPriceBands,
  getPriceBounds,
  parsePriceRange,
  type Book,
} from "./analytics";

const book = (
  id: number,
  price: number,
  rating: number | null,
  title = `Book ${id}`,
): Book => ({ id, title, price, rating, detailUrl: `https://example.com/${id}` });

const books = [
  book(1, 10, 5),
  book(2, 19.99, 1),
  book(3, 20, 4),
  book(4, 45, 4),
  book(5, 45, 2),
];
const bounds = getPriceBounds(books);
const ids = (list: Book[]) => list.map((b) => b.id);

describe("filterBooks", () => {
  it("가격의 양 끝값을 포함한다", () => {
    const price = { min: 19.99, max: 20 };
    expect(ids(filterBooks(books, { price, ratings: [] }))).toEqual([2, 3]);
  });

  it("평점을 고르지 않으면 전체, 고르면 해당 평점만 남긴다", () => {
    expect(filterBooks(books, { price: bounds, ratings: [] })).toHaveLength(5);
    expect(ids(filterBooks(books, { price: bounds, ratings: [2, 4] }))).toEqual([3, 4, 5]);
  });
});

describe("parsePriceRange", () => {
  it("정상 범위와 빈 칸을 처리한다", () => {
    expect(parsePriceRange("15", "30", bounds)).toEqual({ min: 15, max: 30 });
    expect(parsePriceRange("", "", bounds)).toEqual(bounds);
  });

  it("뒤집힌 범위, 음수, 숫자가 아닌 값을 거부한다", () => {
    expect(parsePriceRange("30", "15", bounds)).toBeNull();
    expect(parsePriceRange("-1", "15", bounds)).toBeNull();
    expect(parsePriceRange("abc", "15", bounds)).toBeNull();
  });
});

describe("getKpis", () => {
  it("지표를 계산한다", () => {
    expect(getKpis(books)).toEqual({
      total: 5,
      averageRating: 3.2,
      highRatedCount: 3,
      highRatedRatio: 0.6,
    });
  });

  it("결과가 없으면 평균과 비율은 null이다", () => {
    expect(getKpis([])).toEqual({
      total: 0,
      averageRating: null,
      highRatedCount: 0,
      highRatedRatio: null,
    });
  });

  it("평점이 없는 도서는 평점 계산에서 제외한다", () => {
    const kpis = getKpis([book(1, 10, 4), book(2, 10, null)]);
    expect(kpis).toMatchObject({ total: 2, averageRating: 4, highRatedRatio: 1 });
  });
});

describe("차트 집계", () => {
  it("경계값은 위쪽 구간에 넣고 빈 구간도 유지한다", () => {
    expect(getPriceBands(books, bounds).map((b) => [b.from, b.count])).toEqual([
      [10, 2],
      [20, 1],
      [30, 0],
      [40, 2],
    ]);
  });

  it("도서가 없는 평점의 평균 가격은 null이다", () => {
    expect(getAveragePriceByRating(books).map((r) => r.averagePrice)).toEqual([
      19.99, 45, null, 32.5, 10,
    ]);
  });
});

describe("TOP 목록", () => {
  it("가성비는 4점 이상을 가격, 평점, 제목순으로 정렬한다", () => {
    const list = [
      book(1, 12, 4, "B"),
      book(2, 12, 4, "A"),
      book(3, 12, 5, "Z"),
      book(4, 5, 3),
      book(5, 11, 4),
    ];
    expect(ids(getBestValue(list))).toEqual([5, 3, 2, 1]);
  });

  it("최고가는 가격 내림차순이며 개수를 제한하고 원본을 바꾸지 않는다", () => {
    const before = ids(books);
    expect(ids(getMostExpensive(books, 3))).toEqual([4, 5, 3]);
    expect(ids(books)).toEqual(before);
  });
});
