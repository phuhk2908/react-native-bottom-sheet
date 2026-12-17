import type { ReactNode } from 'react';
import type { ViewProps as RNViewProps } from 'react-native';
import type { AnimatedProps } from 'react-native-reanimated';
import type { ExternalGestureRelation } from '../bottomSheet/types';

export type BottomSheetDraggableViewProps = Omit<RNViewProps, 'style'> & {
  style?: AnimatedProps<RNViewProps>['style'];
  nativeGestureRef?: ExternalGestureRelation;
  refreshControlGestureRef?: ExternalGestureRelation;
  children: ReactNode[] | ReactNode;
};
