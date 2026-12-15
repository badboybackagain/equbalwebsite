import type { Metadata } from "next";
import { BoardLandingPage } from "@/components/BoardLandingPage";
import { BOARDS_DATA } from "@/data/curriculum";
import { absoluteUrl } from "@/config/site";

const board = BOARDS_DATA["maharashtra-board"];

export const metadata: Metadata = {
  title: board.title,
  description: board.metaDescription,
  alternates: { canonical: absoluteUrl(board.path) },
  openGraph: {
    title: board.title,
    description: board.metaDescription,
    url: absoluteUrl(board.path),
  },
};

export default function MaharashtraBoardMathsTuitionPage() {
  return <BoardLandingPage board={board} />;
}
