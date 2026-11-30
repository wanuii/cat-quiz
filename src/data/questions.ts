import type { Question, TagCategory } from "@/types/quiz";

export function createQuestion(category: TagCategory, tag: string): Question {
  return {
    id: `${category}-${tag}`,
    text: `你喜歡${tag}嗎？`,
    category,
    tag,
  };
}
