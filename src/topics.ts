import {
  noul,
  score,
  type NoulQuestion,
  type ScoreQuestion,
} from "@typesafe-ai/sdk";

const TOPICS = {
  camera: {
    subject: "camera",
    mentionQuestion:
      "Does the reviewer describe an opinion or experience about the camera's photos or videos?",
  },
  battery: {
    subject: "battery experience",
    mentionQuestion:
      "Does the reviewer describe an opinion or experience about battery life or charging?",
  },
  display: {
    subject: "display",
    mentionQuestion:
      "Does the reviewer describe an opinion or experience about the screen?",
  },
  design: {
    subject: "design",
    mentionQuestion:
      "Does the reviewer describe an opinion or experience about the phone's appearance, shape, or ergonomics?",
  },
  performance: {
    subject: "performance",
    mentionQuestion:
      "Does the reviewer describe an opinion or experience about speed, responsiveness, multitasking, or gaming?",
  },
  buildQuality: {
    subject: "build quality",
    mentionQuestion:
      "Does the reviewer describe an opinion or experience about the phone's materials, sturdiness, or durability?",
  },
  valueForMoney: {
    subject: "value for money",
    mentionQuestion:
      "Does the reviewer express whether the phone is worth its price?",
  },
};

// Jev scores these 0-4, which maps to 1-5 stars.
const SATISFACTION_LEVELS = [
  "Very dissatisfied",
  "Dissatisfied",
  "Neither satisfied nor dissatisfied, or balanced mixed feedback",
  "Satisfied",
  "Very satisfied",
] as const;

export type Topic = keyof typeof TOPICS;

export const TOPIC_NAMES = Object.keys(TOPICS) as Topic[];

type Questions = Record<`${Topic}_mentioned`, NoulQuestion> &
  Record<`${Topic}_rating`, ScoreQuestion<typeof SATISFACTION_LEVELS>>;

// Two questions per topic: is it mentioned, and how satisfied is the reviewer?
export const QUESTIONS = Object.fromEntries(
  TOPIC_NAMES.flatMap((topic) => {
    const { subject, mentionQuestion } = TOPICS[topic];
    const ratingQuestion = `How satisfied is the reviewer with the ${subject}?`;

    return [
      [`${topic}_mentioned`, noul(mentionQuestion)],
      [`${topic}_rating`, score(ratingQuestion, SATISFACTION_LEVELS)],
    ];
  }),
) as Questions;
