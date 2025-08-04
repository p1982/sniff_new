import { citiesIdSelector, citiesSelector } from '@/selectors/citySelectors';
import { useAppSelector } from '@/store/hooks';
import { useMemo } from 'react';

const useCitiesOfUkraine = () => {
  const cities = useAppSelector(citiesSelector);
  const citiesId = useAppSelector(citiesIdSelector);
  return useMemo(() => {
    return citiesId.map((id) => ({
      label: cities[id]?.city,
      value: cities[id]?.city,
    }));
  }, [citiesId, cities]);
};

export default useCitiesOfUkraine;
