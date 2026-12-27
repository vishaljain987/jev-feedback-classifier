import type { Ratings } from "./rate-reviews.ts";
import { TOPIC_NAMES } from "./topics.ts";

// null means "no data", which is different from a low rating.
export function average(numbers: number[]): number | null {
  if (numbers.length === 0) return null;

  const total = numbers.reduce((sum, value) => sum + value, 0);
  return Number((total / numbers.length).toFixed(2));
}

export function summarizeRatings(allRatings: Ratings[]) {
  return Object.fromEntries(
    TOPIC_NAMES.map((topic) => {
      // Skip reviews that did not mention this topic.
      const stars = allRatings
        .map((ratings) => ratings[topic])
        .filter((value) => value !== undefined);

      return [topic, { average: average(stars), count: stars.length }];
    }),
  );
}
