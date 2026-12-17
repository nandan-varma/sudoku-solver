import { Link } from "react-router";
import { useDocumentMeta } from "@/lib/use-document-meta";

export function NotFound() {
  useDocumentMeta("Page Not Found - Sudoku Solver");

  return (
    <main>
      <h1>Page Not Found</h1>
      <Link to="/">Go home</Link>
    </main>
  );
}
