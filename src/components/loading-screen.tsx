'use client';

import { Progress } from '@/components/ui/progress';

type LoadingScreenProps = {
  progress: number;
};

export default function LoadingScreen({ progress }: LoadingScreenProps) {
  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center">
      <div className="w-full max-w-md text-center">
        <h1 className="text-5xl font-black font-headline text-primary mb-8">Perła S.A.</h1>
        <div className="px-8">
          <Progress value={progress} className="h-2 bg-gray-800" />
          <p className="text-sm text-muted-foreground mt-4 font-mono">
            Ładowanie {Math.round(progress)}%
          </p>
        </div>
      </div>
    </div>
  );
}
