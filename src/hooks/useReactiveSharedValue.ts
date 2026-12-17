import { useEffect, useRef } from 'react';
import type { SharedValue } from 'react-native-reanimated';
import { cancelAnimation, makeMutable } from 'react-native-reanimated';
import type { Primitive } from '../types';

export const useReactiveSharedValue = <T>(
  value: T
): T extends Primitive ? SharedValue<T> : T => {
  const initialValueRef = useRef<T | null>(null);
  const valueRef = useRef<SharedValue<T> | null>(null);

  if (value && typeof value === 'object' && 'value' in value) {
    /**
     * if provided value is a shared value,
     * then we do not initialize another one.
     */
  } else if (valueRef.current === null) {
    initialValueRef.current = value;
    /**
     * if value is an object, then we need to
     * pass a clone.
     */
    if (value !== null && typeof value === 'object') {
      // @ts-expect-error
      valueRef.current = makeMutable({ ...value });
    } else {
      // @ts-expect-error
      valueRef.current = makeMutable(value);
    }
  }

  useEffect(() => {
    if (valueRef.current && initialValueRef.current !== value) {
      initialValueRef.current = value;
      valueRef.current.value = value as T;
    }
  }, [value]);

  useEffect(() => {
    return () => {
      if (valueRef.current) {
        cancelAnimation(valueRef.current);
      }
    };
  }, []);

  // @ts-expect-error
  return valueRef.current ?? value;
};
