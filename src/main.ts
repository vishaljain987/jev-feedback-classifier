import { loadReviews } from "./load-reviews.ts";
import { rateReviews } from "./rate-reviews.ts";
import { average, summarizeRatings } from "./summarize.ts";

const reviews = await loadReviews("data/phone_reviews.csv");
if (reviews.length === 0) throw new Error("No reviews found");

const ratings = await rateReviews(reviews.map((review) => review.text));

console.table(reviews.map((review, i) => ({ id: review.id, ...ratings[i] })));
console.table(summarizeRatings(ratings));

const overall = average(reviews.map((review) => review.overallRating));
console.log(`Average overall rating: ${overall}`);
