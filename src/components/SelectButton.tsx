type SelectButtonProps = {
  type: "yes" | "no";
  onClick: () => void;
  disabled?: boolean;
};

export default function SelectButton({
  type,
  onClick,
  disabled = false,
}: SelectButtonProps) {
  const isYes = type === "yes";

  return (
    <button
      type='button'
      onClick={onClick}
      disabled={disabled}
      aria-label={isYes ? "Yes" : "No"}
      className={`
        flex h-16 w-16 items-center justify-center
        rounded-full border border-white/70
        bg-white/30 backdrop-blur-xl
        shadow-lg shadow-purple-500/10
        transition-all duration-200
        hover:scale-110 hover:bg-white/45
        active:scale-90
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${isYes ? "text-emerald-500" : "text-rose-500"}
      `}
    >
      {type === "yes" && (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          className='h-8 w-8'
        >
          <path
            d='M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
      )}

      {type === "no" && (
        <svg
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2.5'
          className='h-8 w-8'
        >
          <path d='M18 6 6 18M6 6l12 12' strokeLinecap='round' />
        </svg>
      )}
    </button>
  );
}
