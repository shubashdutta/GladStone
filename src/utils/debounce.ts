import { debounce } from 'lodash';

export const debounceApi = (func: () => void, delay: number) =>
  debounce(func, delay);
