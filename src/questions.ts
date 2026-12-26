/**
 * questions.ts
 * All 14 questions we ask Jev about every review.
 * 7 topics x 2 questions:
 *   - "<topic>_mentioned" : Noul  -> is there enough information? (yes/no probability)
 *   - "<topic>_rating"    : Score -> how satisfied is the reviewer? (5 levels)
 */

import { noul, score } from "@typesafe-ai/sdk";

// Topic name shown to users  ->  short id used in the question keys
export const TOPICS = {
  Camera: "camera",
  Battery: "battery",
  Display: "display",
  Design: "design",
  Performance: "performance",
  "Build Quality": "build_quality",
  "Value for Money": "value_for_money",
} as const;

// The 5 satisfaction levels. Index 0 = 1 star ... index 4 = 5 stars.
const SATISFACTION_LEVELS = [
  "Very dissatisfied", // 1 star
  "Dissatisfied", // 2 stars
  "Neither satisfied nor dissatisfied, or balanced mixed feedback", // 3 stars
  "Satisfied", // 4 stars
  "Very satisfied", // 5 stars
] as const;

export const QUESTIONS = {
  // Camera
  camera_mentioned: noul(
    "Does the reviewer describe an opinion or experience about the camera's photos or videos?",
  ),
  camera_rating: score(
    "How satisfied is the reviewer with the camera?",
    SATISFACTION_LEVELS,
  ),

  // Battery
  battery_mentioned: noul(
    "Does the reviewer describe an opinion or experience about battery life or charging?",
  ),
  battery_rating: score(
    "How satisfied is the reviewer with the battery experience?",
    SATISFACTION_LEVELS,
  ),

  // Display
  display_mentioned: noul(
    "Does the reviewer describe an opinion or experience about the screen?",
  ),
  display_rating: score(
    "How satisfied is the reviewer with the display?",
    SATISFACTION_LEVELS,
  ),

  // Design
  design_mentioned: noul(
    "Does the reviewer describe an opinion or experience about the phone's appearance, shape, or ergonomics?",
  ),
  design_rating: score(
    "How satisfied is the reviewer with the design?",
    SATISFACTION_LEVELS,
  ),

  // Performance
  performance_mentioned: noul(
    "Does the reviewer describe an opinion or experience about speed, responsiveness, multitasking, or gaming?",
  ),
  performance_rating: score(
    "How satisfied is the reviewer with the performance?",
    SATISFACTION_LEVELS,
  ),

  // Build Quality
  build_quality_mentioned: noul(
    "Does the reviewer describe an opinion or experience about the phone's materials, sturdiness, or durability?",
  ),
  build_quality_rating: score(
    "How satisfied is the reviewer with the build quality?",
    SATISFACTION_LEVELS,
  ),

  // Value for Money
  value_for_money_mentioned: noul(
    "Does the reviewer express whether the phone is worth its price?",
  ),
  value_for_money_rating: score(
    "How satisfied is the reviewer with the value for money?",
    SATISFACTION_LEVELS,
  ),
};
