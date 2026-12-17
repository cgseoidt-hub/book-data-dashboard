import { getAveragePriceByRating, type Book } from "@/lib/analytics";
import { formatPrice } from "@/lib/format";
import { Card, EmptyState } from "./Card";
import { ColumnChart } from "./ColumnChart";

export function RatingPriceChart({ books }: { books: Book[] }) {
  const rows = getAveragePriceByRating(books);
  const missing = rows.filter((row) => row.averagePrice === null);

  return (
    <Card
      title="평점별 평균 가격"
      description="평점마다 해당 도서의 가격을 평균한 값입니다."
    >
      {missing.length === rows.length ? (
        <EmptyState>조건에 맞는 도서가 없습니다.</EmptyState>
      ) : (
        <>
          <ColumnChart
            categoryName="평점"
            valueName="평균 가격"
            columns={rows.map(({ rating, count, averagePrice }) => ({
              label: `${rating}점`,
              value: averagePrice,
              valueText:
                averagePrice === null ? "데이터 없음" : formatPrice(averagePrice),
              detail: averagePrice === null ? undefined : `도서 ${count}권`,
            }))}
          />
          {missing.length > 0 && (
            <p className="mt-2 text-sm text-muted">
              데이터 없음: {missing.map((row) => `${row.rating}점`).join(", ")}
            </p>
          )}
        </>
      )}
    </Card>
  );
}
