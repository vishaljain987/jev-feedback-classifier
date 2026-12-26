import { TypeSafeClient } from "@typesafe-ai/sdk";
import { QUESTIONS, TOPICS } from "./questions.ts";

// Keep a topic's rating only if Jev is at least this sure the topic is discussed
const MENTION_THRESHOLD = 0.5;

const jevClient = new TypeSafeClient();
type TopicName = keyof typeof TOPICS;
type TopicId = (typeof TOPICS)[TopicName];

type ReviewRatings = Partial<Record<TopicName, number>>;

const analyzeReview = async (reviewText: string): Promise<ReviewRatings> => {
  const { answers } = await jevClient.systemOne({
    state: reviewText,
    questions: QUESTIONS,
  });

  const ratings: ReviewRatings = {};
  const topics = Object.entries(TOPICS) as [TopicName, TopicId][];

  for (const [topic_name, topic_id] of topics) {
    const mentioned = answers[`${topic_id}_mentioned`].noul;
    if (mentioned >= MENTION_THRESHOLD) {
      const score = answers[`${topic_id}_rating`].score;
      const stars = score + 1;
      ratings[topic_name] = Math.round(stars);
    }
  }
  return ratings;
};

export default analyzeReview;
