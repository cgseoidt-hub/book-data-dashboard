import { RATINGS, type PriceRange } from "@/lib/analytics";

type Props = {
  bounds: PriceRange;
  minText: string;
  maxText: string;
  priceError: boolean;
  ratings: number[];
  onPriceChange: (minText: string, maxText: string) => void;
  onRatingsChange: (ratings: number[]) => void;
  onReset: () => void;
};

const inputClass =
  "w-24 rounded-md border border-hairline bg-surface px-3 py-2 tabular-nums aria-invalid:border-critical";

export function Filters({
  bounds,
  minText,
  maxText,
  priceError,
  ratings,
  onPriceChange,
  onRatingsChange,
  onReset,
}: Props) {
  const priceInput = {
    type: "number",
    inputMode: "decimal",
    min: 0,
    step: "any",
    "aria-invalid": priceError,
    "aria-describedby": priceError ? "price-error" : undefined,
    className: inputClass,
  } as const;

  return (
    <div>
      <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
        <fieldset>
          <legend className="mb-1 text-sm text-muted">가격 범위 (£)</legend>
          <div className="flex items-center gap-2">
            <input
              {...priceInput}
              aria-label="최소 가격"
              placeholder={String(bounds.min)}
              value={minText}
              onChange={(e) => onPriceChange(e.target.value, maxText)}
            />
            <span aria-hidden>~</span>
            <input
              {...priceInput}
              aria-label="최대 가격"
              placeholder={String(bounds.max)}
              value={maxText}
              onChange={(e) => onPriceChange(minText, e.target.value)}
            />
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-1 text-sm text-muted">
            평점 (선택하지 않으면 전체)
          </legend>
          <div className="flex gap-1">
            {RATINGS.map((rating) => {
              const selected = ratings.includes(rating);
              return (
                <button
                  key={rating}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    onRatingsChange(
                      selected
                        ? ratings.filter((r) => r !== rating)
                        : [...ratings, rating],
                    )
                  }
                  className="rounded-md border border-hairline bg-surface px-3 py-2 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-surface"
                >
                  {rating}점
                </button>
              );
            })}
          </div>
        </fieldset>

        <button
          type="button"
          onClick={onReset}
          className="rounded-md px-3 py-2 text-muted underline underline-offset-4 hover:text-ink"
        >
          초기화
        </button>
      </div>

      {priceError && (
        <p id="price-error" role="alert" className="mt-2 text-sm">
          ⚠ 최소 가격은 0 이상이고 최대 가격보다 클 수 없습니다. 직전 범위를
          유지합니다.
        </p>
      )}
    </div>
  );
}
