"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="mt-6">
      <p>도서 데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-4 rounded-md border border-hairline bg-surface px-4 py-2"
      >
        다시 시도
      </button>
    </div>
  );
}
