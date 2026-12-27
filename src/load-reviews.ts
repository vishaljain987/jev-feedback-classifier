import { readFile } from "node:fs/promises";
import { parse } from "csv-parse/sync";

type Review = {
  id: string;
  text: string;
  overallRating: number;
};

type CsvRow = {
  review_id: string;
  review_text: string;
  overall_rating: string;
};

export async function loadReviews(path: string): Promise<Review[]> {
  const csv = await readFile(path, "utf-8");
  const rows = parse<CsvRow>(csv, {
    columns: true,
    bom: true,
    skip_empty_lines: true,
  });

  return rows.map((row) => ({
    id: row.review_id,
    text: row.review_text,
    overallRating: Number(row.overall_rating),
  }));
}
