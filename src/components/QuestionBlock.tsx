import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  MotionValue,
} from "motion/react";
import SelectButton from "./SelectButton";
import type { Question } from "../types/quiz";

type QuestionCardProps = {
  question: Question;
  onAnswer: (answer: boolean) => void;
  currentIndex: number;
  length: number;
};

const SWIPE_THRESHOLD = 100;

export default function QuestionBlock({
  question,
  onAnswer,
  currentIndex,
  length,
}: QuestionCardProps) {
  const x = useMotionValue(0);
  const isAnimating = useRef(false);
  const [isLeaving, setIsLeaving] = useState(false);

  const hasNextQuestion = currentIndex < length - 1;

  const swipeCard = async (answer: boolean) => {
    if (isAnimating.current) return;

    isAnimating.current = true;
    setIsLeaving(true);

    await animate(x, answer ? 600 : -600, {
      duration: 0.3,
      ease: "easeOut",
    });

    onAnswer(answer);
  };

  const handleDragEnd = () => {
    if (isAnimating.current) return;

    const currentX = x.get();

    if (Math.abs(currentX) >= SWIPE_THRESHOLD) {
      void swipeCard(currentX > 0);

      return;
    }

    animate(x, 0, {
      type: "spring",
      stiffness: 300,
      damping: 17,
      mass: 0.8,
    });
  };

  return (
    <div className='flex w-full flex-col items-center gap-8'>
      <div className='relative h-80 w-full max-w-sm'>
        {hasNextQuestion && <NextQuestionCard x={x} />}

        <QuestionCard
          isLeaving={isLeaving}
          x={x}
          handleDragEnd={handleDragEnd}
          question={question}
          currentIndex={currentIndex}
          length={length}
        />
      </div>

      <SelectButtonWrapper swipeCard={swipeCard} isLeaving={isLeaving} />
    </div>
  );
}

function QuestionCard({
  isLeaving,
  x,
  question,
  currentIndex,
  length,
  handleDragEnd,
}: {
  isLeaving: boolean;
  x: MotionValue<number>;
  question: Question;
  currentIndex: number;
  length: number;
  handleDragEnd: () => void;
}) {
  const rotate = useTransform(x, [-200, 200], [-15, 15]);

  const yesOpacity = useTransform(x, [0, 100], [0, 1]);
  const noOpacity = useTransform(x, [-100, 0], [1, 0]);

  return (
    <motion.div
      drag={isLeaving ? false : "x"}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={1}
      dragMomentum={false}
      onDragEnd={handleDragEnd}
      style={{ x, rotate }}
      whileDrag={{ scale: 1.04 }}
      className='
          absolute inset-0 z-10
          flex cursor-grab flex-col
          items-center justify-center
          rounded-3xl border border-white/60
          bg-white/25 p-8 text-center
          shadow-xl shadow-purple-500/10
          backdrop-blur-xl
          active:cursor-grabbing
          touch-none
        '
    >
      <p className='mb-4 text-xs tracking-widest text-purple-700/60'>
        {currentIndex + 1} / {length}
      </p>

      <motion.span
        style={{ opacity: noOpacity }}
        className='absolute left-6 top-6 font-bold text-rose-500'
      >
        NO
      </motion.span>

      <motion.span
        style={{ opacity: yesOpacity }}
        className='absolute right-6 top-6 font-bold text-emerald-500'
      >
        YES
      </motion.span>

      <h2 className='text-2xl font-semibold leading-relaxed text-purple-900'>
        {question.text}
      </h2>

      <p className='mt-3 text-sm text-purple-800/50'>FOLLOW YOUR HEART ✦</p>
    </motion.div>
  );
}

function NextQuestionCard({ x }: { x: MotionValue<number> }) {
  const nextCardScale = useTransform(x, [-200, 0, 200], [1, 0.94, 1]);

  return (
    <motion.div
      style={{ scale: nextCardScale }}
      className='
            absolute inset-0 z-0
            flex flex-col items-center justify-center
            rounded-3xl border border-white/50
            bg-white/20 p-8 text-center
            shadow-lg shadow-purple-500/10
            backdrop-blur-xl
            pointer-events-none
          '
    >
      <h2 className='mt-4 font-semibold text-purple-900/40'>NEXT QUESTION</h2>
    </motion.div>
  );
}

function SelectButtonWrapper({
  swipeCard,
  isLeaving,
}: {
  swipeCard: (answer: boolean) => void;
  isLeaving: boolean;
}) {
  return (
    <div className='flex items-center gap-8'>
      <SelectButton
        type='no'
        onClick={() => void swipeCard(false)}
        disabled={isLeaving}
      />

      <span className='text-xs tracking-widest text-purple-800/70'>
        SWIPE TO ANSWER
      </span>

      <SelectButton
        type='yes'
        onClick={() => void swipeCard(true)}
        disabled={isLeaving}
      />
    </div>
  );
}
