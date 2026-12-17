import { Dashboard } from "@/components/Dashboard";
import { getBooks } from "@/lib/books";

export default async function Page() {
  return <Dashboard books={await getBooks()} />;
}
