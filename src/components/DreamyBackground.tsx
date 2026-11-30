import type { ReactNode } from "react";

type DreamyBackgroundProps = {
  children: ReactNode;
};

export default function DreamyBackground({ children }: DreamyBackgroundProps) {
  return (
    <div className='relative min-h-screen overflow-hidden bg-gradient-to-br from-[#c9bcff] via-[#f7cfeb] to-[#b9d8ff]'>
      <div className='absolute -top-24 -left-20 h-72 w-72 rounded-full bg-[#f3e6ff]/85 blur-[70px]' />

      <div className='absolute top-1/4 -right-16 h-64 w-64 rounded-full bg-[#ffd9f1]/80 blur-[65px]' />

      <div className='absolute -right-20 -bottom-24 h-80 w-80 rounded-full bg-[#8dc7ff]/65 blur-[80px]' />

      <main className='relative z-10 flex min-h-screen items-center justify-center p-6'>
        {children}
      </main>
    </div>
  );
}
