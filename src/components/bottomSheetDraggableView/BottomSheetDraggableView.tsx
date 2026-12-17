import React, { memo, useMemo } from 'react';
import {
  GestureDetector,
  type PanGestureConfig,
  usePanGesture,
} from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import { BottomSheetDraggableContext } from '../../contexts/gesture';
import {
  useBottomSheetGestureHandlers,
  useBottomSheetInternal,
} from '../../hooks';
import type { BottomSheetDraggableViewProps } from './types';

type ExternalGestureRelation = Exclude<
  NonNullable<PanGestureConfig['simultaneousWith']>,
  unknown[]
>;

const BottomSheetDraggableViewComponent = ({
  nativeGestureRef,
  refreshControlGestureRef,
  style,
  children,
  ...rest
}: BottomSheetDraggableViewProps) => {
  //#region hooks
  const {
    enableContentPanningGesture,
    simultaneousHandlers: _providedSimultaneousHandlers,
    waitFor,
    activeOffsetX,
    activeOffsetY,
    failOffsetX,
    failOffsetY,
  } = useBottomSheetInternal();
  const { contentPanGestureHandler } = useBottomSheetGestureHandlers();
  //#endregion

  //#region variables
  const simultaneousHandlers = useMemo(() => {
    const refs: ExternalGestureRelation[] = [];

    if (nativeGestureRef) {
      refs.push(nativeGestureRef);
    }

    if (refreshControlGestureRef) {
      refs.push(refreshControlGestureRef);
    }

    if (_providedSimultaneousHandlers) {
      if (Array.isArray(_providedSimultaneousHandlers)) {
        refs.push(..._providedSimultaneousHandlers);
      } else {
        refs.push(_providedSimultaneousHandlers);
      }
    }

    return refs;
  }, [
    _providedSimultaneousHandlers,
    nativeGestureRef,
    refreshControlGestureRef,
  ]);
  const draggableGesture = usePanGesture({
    enabled: enableContentPanningGesture,
    shouldCancelWhenOutside: false,
    runOnJS: false,
    onActivate: contentPanGestureHandler.handleOnStart,
    onUpdate: contentPanGestureHandler.handleOnChange,
    onDeactivate: contentPanGestureHandler.handleOnEnd,
    onFinalize: contentPanGestureHandler.handleOnFinalize,
    requireToFail: waitFor,
    simultaneousWith:
      simultaneousHandlers.length > 0 ? simultaneousHandlers : undefined,
    activeOffsetX,
    activeOffsetY,
    failOffsetX,
    failOffsetY,
  });
  //#endregion

  return (
    <GestureDetector gesture={draggableGesture}>
      <BottomSheetDraggableContext.Provider value={draggableGesture}>
        <Animated.View style={style} {...rest}>
          {children}
        </Animated.View>
      </BottomSheetDraggableContext.Provider>
    </GestureDetector>
  );
};

const BottomSheetDraggableView = memo(BottomSheetDraggableViewComponent);
BottomSheetDraggableView.displayName = 'BottomSheetDraggableView';

export default BottomSheetDraggableView;
