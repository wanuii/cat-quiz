import type { tags } from "@/data/tags";

export type TagCategory = (typeof tags)[number]["category"];

// export type Question = {
//   id: number;
//   text: string;
// };

export type Question = {
  id: string;
  text: string;
  category: TagCategory;
  tag: string;
};

export type Answer = {
  questionId: string;
  tag: string;
  answer: boolean;
};
