import type React from 'react';
import type { RefreshControlProps } from 'react-native';
import type {
  NativeGesture,
  NativeViewGestureHandlerProps,
} from 'react-native-gesture-handler';
import BottomSheetRefreshControl from './BottomSheetRefreshControl';

export default BottomSheetRefreshControl as never as React.MemoExoticComponent<
  React.ForwardRefExoticComponent<
    RefreshControlProps & {
      scrollableGesture: NativeGesture;
      children: React.ReactNode | React.ReactNode[];
    } & React.RefAttributes<
        React.ComponentType<
          NativeViewGestureHandlerProps & React.RefAttributes<never>
        >
      >
  >
>;
