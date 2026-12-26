import { parseReviews } from "./review.ts";
import analyzeReview from "./analyzer.ts";
const reviews = await parseReviews();
const [firstReview] = reviews;
if (!firstReview) throw new Error("No reviews loaded");

const ratings = await analyzeReview(firstReview.reviewText);
console.log(ratings);
