import type { Book } from "@/lib/analytics";
import { formatPrice } from "@/lib/format";
import { Card, EmptyState } from "./Card";

type Props = {
  title: string;
  description: string;
  books: Book[];
  emptyMessage: string;
};

export function TopList({ title, description, books, emptyMessage }: Props) {
  return (
    <Card title={title} description={description}>
      {books.length === 0 ? (
        <EmptyState>{emptyMessage}</EmptyState>
      ) : (
        <ol className="text-sm">
          {books.map((book, index) => (
            <li
              key={book.id}
              className="flex items-baseline gap-3 border-t border-hairline py-2.5 first:border-t-0"
            >
              <span className="w-5 shrink-0 text-right tabular-nums text-muted">
                {index + 1}
              </span>
              <a
                href={book.detailUrl}
                target="_blank"
                rel="noreferrer"
                title={book.title}
                className="min-w-0 flex-1 underline-offset-4 hover:underline"
              >
                <span className="line-clamp-2">{book.title}</span>
              </a>
              <span className="shrink-0 text-muted">
                {book.rating === null ? "평점 없음" : `${book.rating}점`}
              </span>
              <span className="w-14 shrink-0 text-right font-semibold tabular-nums">
                {formatPrice(book.price)}
              </span>
            </li>
          ))}
        </ol>
      )}
    </Card>
  );
}
