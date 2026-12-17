import { getKpis, type Book } from "@/lib/analytics";

export function KpiCards({ books }: { books: Book[] }) {
  const { total, averageRating, highRatedCount, highRatedRatio } =
    getKpis(books);

  const items = [
    { label: "총 도서 수", value: `${total}권`, note: "현재 필터 기준" },
    {
      label: "평균 평점",
      value: averageRating === null ? "–" : averageRating.toFixed(2),
      note: "5점 만점",
    },
    {
      label: "고평점 도서 비율",
      value:
        highRatedRatio === null ? "–" : `${Math.round(highRatedRatio * 100)}%`,
      note: `평점 4점 이상 ${highRatedCount}권`,
    },
  ];

  return (
    <dl className="grid gap-4 sm:grid-cols-3">
      {items.map(({ label, value, note }) => (
        <div
          key={label}
          className="rounded-lg border border-hairline bg-surface p-5"
        >
          <dt className="text-sm text-muted">{label}</dt>
          <dd className="mt-1 text-3xl font-semibold">{value}</dd>
          <dd className="mt-1 text-sm text-muted">{note}</dd>
        </div>
      ))}
    </dl>
  );
}
