import { parse } from "csv-parse/sync";
import { readFile } from "node:fs/promises";

type Review = {
  reviewId: string;
  phoneModel: string;
  overallRating: number;
  reviewText: string;
  isSynthetic: boolean;
};
type CsvRow = Record<
  | "review_id"
  | "phone_model"
  | "overall_rating"
  | "review_text"
  | "is_synthetic",
  string
>;
export async function parseReviews(): Promise<Review[]> {
  const csv = await readFile("phone_reviews.csv", "utf-8");
  const rows = parse<CsvRow>(csv, {
    columns: true,
    bom: true,
    skip_empty_lines: true,
  });
  return rows.map((row) => ({
    reviewId: row.review_id,
    phoneModel: row.phone_model,
    overallRating: Number(row.overall_rating),
    reviewText: row.review_text,
    isSynthetic: Boolean(row.is_synthetic),
  }));
}
