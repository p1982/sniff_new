import {
  animalsIdSelector,
  animalsSelector,
} from '@/selectors/animalSelectors';
import { useAppSelector } from '@/store/hooks';
import { useMemo } from 'react';

const useBreeds = () => {
  const animals = useAppSelector(animalsSelector);
  const animalsId = useAppSelector(animalsIdSelector);
  return useMemo(() => {
    const breedMap = new Map<string, { label: string; value: string }>();
    animalsId.forEach((id) => {
      const breed = animals[id]?.breed || '';
      if (breed && !breedMap.has(breed)) {
        breedMap.set(breed, { label: breed, value: breed });
      }
    });
    return Array.from(breedMap.values());
  }, [animalsId, animals]);
};
export default useBreeds;
