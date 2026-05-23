import { useEffect, useState } from 'react';

export const preloadImages = (imageSources: string[]): Promise<void[]> => {
  return Promise.all(
    imageSources.map((src) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve(); // 에러 시에도 계속 진행
        img.src = src;
      });
    })
  );
};

export const useImagePreloader = (imageSources: string[]) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    preloadImages(imageSources).then(() => {
      setIsLoaded(true);
    });
  }, [imageSources]);

  return isLoaded;
};








