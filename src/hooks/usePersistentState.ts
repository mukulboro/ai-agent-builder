import {
  useState,
  type Dispatch,
  type SetStateAction
} from 'react';

/**
 * A hook that manages state and persists it to localStorage without side-effects (useEffect).

 */
export function usePersistentState<T>(
  key: string,
  initialValue: T
): [T, Dispatch<SetStateAction<T>>] {
  const [state, setState] = useState<T>(() => {
    const stored = localStorage.getItem(key);
    try {
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setPersistentState: Dispatch<SetStateAction<T>> = (value) => {
    setState(prev => {
      const nextValue = value instanceof Function ? value(prev) : value;
      localStorage.setItem(key, JSON.stringify(nextValue));
      return nextValue;
    });
  };

  return [state, setPersistentState];
}
