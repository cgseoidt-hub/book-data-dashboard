import { cacheLife } from "next/cache";
import type { Book } from "./analytics";
import { createSupabaseClient } from "./supabase";

export async function getBooks(): Promise<Book[]> {
  "use cache";
  cacheLife({ revalidate: 300, expire: 3600 });

  const { data, count, error } = await createSupabaseClient()
    .from("books")
    .select("id, title, price, rating, detail_url", { count: "exact" })
    .order("id");

  if (error) throw new Error(`도서 조회 실패: ${error.message}`);
  // API의 최대 행 수(기본 1,000)에 걸려 일부만 집계되는 상황을 막는다.
  if (count !== null && data.length < count) {
    throw new Error(`도서 ${count}권 중 ${data.length}권만 조회되었습니다.`);
  }

  return data.map((row) => ({
    id: row.id,
    title: row.title,
    price: Number(row.price),
    rating: row.rating,
    detailUrl: row.detail_url,
  }));
}
