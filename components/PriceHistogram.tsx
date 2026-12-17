import { getPriceBands, type Book, type PriceRange } from "@/lib/analytics";
import { Card, EmptyState } from "./Card";
import { ColumnChart } from "./ColumnChart";

export function PriceHistogram({
  books,
  bounds,
}: {
  books: Book[];
  bounds: PriceRange;
}) {
  return (
    <Card
      title="가격대별 도서 수"
      description="£10 단위. 각 구간은 시작 가격을 포함하고 끝 가격은 포함하지 않습니다."
    >
      {books.length === 0 ? (
        <EmptyState>조건에 맞는 도서가 없습니다.</EmptyState>
      ) : (
        <ColumnChart
          categoryName="가격대"
          valueName="도서 수"
          columns={getPriceBands(books, bounds).map(({ from, to, count }) => ({
            label: `£${from}–${to}`,
            value: count,
            valueText: `${count}권`,
          }))}
        />
      )}
    </Card>
  );
}
