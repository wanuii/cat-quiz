import type { Cat } from "@/data/cats";

type QuizResultProps = {
  recommendedCat: Cat | null;
  isFallback: boolean;
  onRestart: () => void;
};

export default function QuizResult({
  recommendedCat,
  isFallback,
  onRestart,
}: QuizResultProps) {
  if (!recommendedCat) return null;

  return (
    <div className='flex flex-col items-center gap-4 text-center text-white'>
      <h1 className='text-2xl font-bold'>測驗完成！</h1>

      <div className='flex flex-col items-center gap-2'>
        <p>{recommendedCat.tags.join("・")}</p>

        <h2 className='text-purple-700'>
          {isFallback
            ? "目前沒有符合條件的貓咪，為您推薦——"
            : "你的命運之喵是——"}
        </h2>

        <h3 className='text-xl font-bold text-purple-900'>
          {recommendedCat.name}
        </h3>

        <img
          src={recommendedCat.imageUrl}
          className='h-48 w-48 rounded-2xl object-cover'
        />
      </div>

      <button
        type='button'
        onClick={onRestart}
        className='rounded-full border border-white/60 bg-white-900/70 px-6 py-3 shadow-lg backdrop-blur-xl transition-all hover:scale-105 hover:bg-white/50 active:scale-95'
      >
        再玩一次 ↻
      </button>
    </div>
  );
}
