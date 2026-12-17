import { createContext } from 'react';
import type { PanGesture } from 'react-native-gesture-handler';
import type { GestureHandlersHookType } from '../types';

export interface BottomSheetGestureHandlersContextType {
  contentPanGestureHandler: ReturnType<GestureHandlersHookType>;
  handlePanGestureHandler: ReturnType<GestureHandlersHookType>;
}

export const BottomSheetGestureHandlersContext =
  createContext<BottomSheetGestureHandlersContextType | null>(null);

export const BottomSheetDraggableContext = createContext<PanGesture | null>(
  null
);
