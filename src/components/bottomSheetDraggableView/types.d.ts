import type { ReactNode } from 'react';
import type { ViewProps as RNViewProps } from 'react-native';
import type { PanGesture } from 'react-native-gesture-handler';

type ExternalGestureRef = Exclude<
  Parameters<PanGesture['simultaneousWithExternalGesture']>[0],
  unknown[]
>;

export type BottomSheetDraggableViewProps = RNViewProps & {
  nativeGestureRef?: ExternalGestureRef;
  refreshControlGestureRef?: ExternalGestureRef;
  children: ReactNode[] | ReactNode;
};
