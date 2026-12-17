import type React from 'react';
import type { RefreshControlProps } from 'react-native';
import type { NativeGesture } from 'react-native-gesture-handler';
import BottomSheetRefreshControl from './BottomSheetRefreshControl';

export default BottomSheetRefreshControl as never as React.MemoExoticComponent<
  React.FC<
    RefreshControlProps & {
      scrollableGesture: NativeGesture;
      children: React.ReactNode | React.ReactNode[];
    }
  >
>;
