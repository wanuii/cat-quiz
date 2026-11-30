import cat1 from "@/assets/cats/cat1.png";
import cat2 from "@/assets/cats/cat2.png";
import cat3 from "@/assets/cats/cat3.png";
import cat4 from "@/assets/cats/cat4.png";
import cat5 from "@/assets/cats/cat5.png";
import cat6 from "@/assets/cats/cat6.png";
import cat7 from "@/assets/cats/cat7.png";

export type Cat = {
  id: string;
  name: string;
  tags: string[];
  imageUrl: string;
};

export const cats: Cat[] = [
  {
    id: "cat-1",
    name: "黑豆",
    tags: ["幼貓", "黑貓", "害羞的"],
    imageUrl: cat1,
  },
  {
    id: "cat-2",
    name: "小斑",
    tags: ["幼貓", "虎斑貓", "害羞的"],
    imageUrl: cat2,
  },
  {
    id: "cat-3",
    name: "奶糖",
    tags: ["幼貓", "虎斑貓", "親人的"],
    imageUrl: cat3,
  },
  {
    id: "cat-4",
    name: "小花",
    tags: ["幼貓", "三花貓", "害羞的"],
    imageUrl: cat4,
  },
  {
    id: "cat-5",
    name: "公主",
    tags: ["成貓", "白貓", "害羞的"],
    imageUrl: cat5,
  },
  {
    id: "cat-6",
    name: "芋圓",
    tags: ["成貓", "虎斑貓", "親人的"],
    imageUrl: cat6,
  },
  {
    id: "cat-7",
    name: "雪球",
    tags: ["幼貓", "白貓", "親人的"],
    imageUrl: cat7,
  },
];
