import { Link } from "react-router";
import { useDocumentMeta } from "@/lib/use-document-meta";

export function HomePage() {
  useDocumentMeta(
    "Sudoku Solver",
    "Solve Sudoku puzzles and play Pong in your browser."
  );

  return (
    <main>
      <Link to="/game">Pong</Link>
    </main>
  );
}
