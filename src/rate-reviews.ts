import { TypeSafeClient } from "@typesafe-ai/sdk";
import { QUESTIONS, TOPIC_NAMES, type Topic } from "./topics.ts";

// Rate a topic only if Jev is at least this sure the review discusses it.
const MIN_MENTION_PROBABILITY = 0.5;

// Reads TYPESAFE_API_KEY from the environment.
const client = new TypeSafeClient();

// Stars (1-5) for the topics a review mentions.
export type Ratings = Partial<Record<Topic, number>>;

async function rateReview(text: string): Promise<Ratings> {
  const { answers } = await client.systemOne({
    state: text,
    questions: QUESTIONS,
  });

  const ratings: Ratings = {};
  for (const topic of TOPIC_NAMES) {
    if (answers[`${topic}_mentioned`].noul >= MIN_MENTION_PROBABILITY) {
      ratings[topic] = Math.round(answers[`${topic}_rating`].score) + 1;
    }
  }
  return ratings;
}

// Results are in the same order as the input texts.
export async function rateReviews(texts: string[]): Promise<Ratings[]> {
  const allRatings: Ratings[] = [];

  for (const text of texts) {
    allRatings.push(await rateReview(text));
    console.log(`Rated ${allRatings.length}/${texts.length} reviews`);
  }
  return allRatings;
}
