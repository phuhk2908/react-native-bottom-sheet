import React, { memo, useContext, useMemo } from 'react';
import { RefreshControl, type RefreshControlProps } from 'react-native';
import {
  GestureDetector,
  type NativeGesture,
  type NativeGestureConfig,
  useNativeGesture,
} from 'react-native-gesture-handler';
import Animated, { useAnimatedProps } from 'react-native-reanimated';
import { SCROLLABLE_STATUS } from '../../constants';
import { BottomSheetDraggableContext } from '../../contexts/gesture';
import { useBottomSheetInternal } from '../../hooks';

const AnimatedRefreshControl = Animated.createAnimatedComponent(RefreshControl);

interface BottomSheetRefreshControlProps extends RefreshControlProps {
  scrollableGesture: NativeGesture;
}

function BottomSheetRefreshControlComponent({
  onRefresh,
  scrollableGesture,
  ...rest
}: BottomSheetRefreshControlProps) {
  //#region hooks
  const draggableGesture = useContext(BottomSheetDraggableContext);
  const {
    animatedScrollableStatus: animatedScrollableState,
    enableContentPanningGesture,
  } = useBottomSheetInternal();
  //#endregion

  if (!draggableGesture && enableContentPanningGesture) {
    throw "'BottomSheetRefreshControl' cannot be used out of the BottomSheet!";
  }

  //#region variables
  const animatedProps = useAnimatedProps(
    () => ({
      enabled: animatedScrollableState.value === SCROLLABLE_STATUS.UNLOCKED,
    }),
    [animatedScrollableState]
  );

  const simultaneousWith = useMemo<
    NativeGestureConfig['simultaneousWith']
  >(() => {
    if (!draggableGesture) {
      return undefined;
    }
    return [draggableGesture, scrollableGesture];
  }, [draggableGesture, scrollableGesture]);

  const gesture = useNativeGesture({
    enabled: Boolean(draggableGesture),
    simultaneousWith,
    shouldCancelWhenOutside: true,
  });

  //#endregion

  // render
  if (draggableGesture) {
    return (
      <GestureDetector gesture={gesture}>
        <AnimatedRefreshControl
          {...rest}
          onRefresh={onRefresh}
          animatedProps={animatedProps}
        />
      </GestureDetector>
    );
  }
  return (
    <AnimatedRefreshControl
      {...rest}
      onRefresh={onRefresh}
      animatedProps={animatedProps}
    />
  );
}

const BottomSheetRefreshControl = memo(BottomSheetRefreshControlComponent);
BottomSheetRefreshControl.displayName = 'BottomSheetRefreshControl';

export default BottomSheetRefreshControl;
