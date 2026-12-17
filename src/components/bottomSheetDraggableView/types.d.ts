import type { ReactNode } from 'react';
import type { ViewProps as RNViewProps } from 'react-native';
import type { PanGestureConfig } from 'react-native-gesture-handler';
import type { AnimatedProps } from 'react-native-reanimated';

type ExternalGestureRelation = Exclude<
  NonNullable<PanGestureConfig['simultaneousWith']>,
  unknown[]
>;

export type BottomSheetDraggableViewProps = Omit<RNViewProps, 'style'> & {
  style?: AnimatedProps<RNViewProps>['style'];
  nativeGestureRef?: ExternalGestureRelation;
  refreshControlGestureRef?: ExternalGestureRelation;
  children: ReactNode[] | ReactNode;
};
