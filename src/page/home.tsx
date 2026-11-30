import { useState } from "react";
import QuestionBlock from "@/components/QuestionBlock";
import QuizResult from "@/components/QuizResult";
import { tags } from "@/data/tags";
import { createQuestion } from "@/data/questions";
import type { Question, Answer } from "@/types/quiz";
import { cats, type Cat } from "@/data/cats";

type Recommendation = {
  cat: Cat;
  isFallback: boolean;
};

const createRandomQuestion = (
  previousAnswers: Answer[] = []
): Question | null => {
  // 找出「尚未回答過」的 Tag
  const availableTags = tags.filter(
    ({ category, tag }) =>
      !previousAnswers.some((item) => item.questionId === `${category}-${tag}`)
  );

  const selected = getRandomTag(availableTags);

  if (!selected) return null;

  return createQuestion(selected.category, selected.tag);
};

const getRandomTag = <T,>(tags: readonly T[]): T | undefined => {
  if (tags.length === 0) return undefined;

  const randomIndex = Math.floor(Math.random() * tags.length);

  return tags[randomIndex];
};

const recommendCat = (answers: Answer[]): Recommendation | null => {
  const dislikedTags = answers
    .filter((item) => !item.answer)
    .map((item) => item.tag);

  const likedTags = answers
    .filter((item) => item.answer)
    .map((item) => item.tag);

  const availableCats = cats.filter(
    (cat) => !dislikedTags.some((tag) => cat.tags.includes(tag))
  );

  const isFallback = availableCats.length === 0;

  const candidateCats = isFallback ? cats : availableCats;

  const rankedCats = [...candidateCats].sort((a, b) => {
    // 計算各自違反多少個 NO 條件
    const dislikedA = dislikedTags.filter((tag) => a.tags.includes(tag)).length;

    const dislikedB = dislikedTags.filter((tag) => b.tags.includes(tag)).length;

    // 計算各自符合多少個 YES 條件
    const scoreA = likedTags.filter((tag) => a.tags.includes(tag)).length;

    const scoreB = likedTags.filter((tag) => b.tags.includes(tag)).length;

    // 優先選擇違反較少 NO 條件的貓咪
    if (dislikedA !== dislikedB) {
      return dislikedA - dislikedB;
    }

    // NO 條件相同時，再比較 YES 分數
    return scoreB - scoreA;
  });

  const cat = rankedCats[0];

  if (!cat) return null;

  return {
    cat,
    isFallback,
  };
};

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(() =>
    createRandomQuestion()
  );

  const [answers, setAnswers] = useState<Answer[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const recommendation = recommendCat(answers);

  const handleAnswer = (answer: boolean) => {
    if (!currentQuestion) return;

    const updatedAnswers: Answer[] = [
      ...answers,
      {
        questionId: currentQuestion.id,
        tag: currentQuestion.tag,
        answer,
      },
    ];

    setAnswers(updatedAnswers);
    setCurrentIndex((prev) => prev + 1);

    setCurrentQuestion(createRandomQuestion(updatedAnswers));
  };

  const handleRestart = () => {
    setAnswers([]);
    setCurrentIndex(0);
    setCurrentQuestion(createRandomQuestion([]));
  };

  return (
    <div className='flex min-h-screen items-center justify-center'>
      {currentQuestion ? (
        <QuestionBlock
          key={`${currentQuestion.id}-${currentIndex}`}
          question={currentQuestion}
          onAnswer={handleAnswer}
          currentIndex={currentIndex}
          length={tags.length}
        />
      ) : (
        <QuizResult
          recommendedCat={recommendation?.cat ?? null}
          isFallback={recommendation?.isFallback ?? false}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
