export const formatAge = (age: number | null): string => {
  if (age === null) {
    return 'Невідомо';
  }
  if (age < 1 / 12) {
    return `${age} місяць`;
  }
  if (age <= 0.4 && age > 0.1) {
    return `${age} місяця`;
  }
  if (age < 1) {
    return `${age} місяців`;
  }
  if (age === 1) {
    return `${age} рік`;
  }
  if (age <= 4 && age > 1) {
    return `${age} роки`;
  }
  return `${age} років`;
};
