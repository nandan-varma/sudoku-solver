import { BrowserRouter, Route, Routes } from "react-router";
import { GamePage } from "@/pages/GamePage";
import { HomePage } from "@/pages/HomePage";
import { NotFound } from "@/pages/NotFound";
import { SudokuPage } from "@/pages/SudokuPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="game" element={<GamePage />} />
        <Route path="sudoku" element={<SudokuPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
