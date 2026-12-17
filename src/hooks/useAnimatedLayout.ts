import { useEffect, useMemo, useState } from 'react';
import { Dimensions, type ScaledSize } from 'react-native';
import {
  cancelAnimation,
  makeMutable,
  type SharedValue,
  useAnimatedReaction,
} from 'react-native-reanimated';
import { INITIAL_CONTAINER_LAYOUT, INITIAL_LAYOUT_VALUE } from '../constants';
import type { ContainerLayoutState, LayoutState } from '../types';

const INITIAL_STATE: LayoutState = {
  window: Dimensions.get('window'),
  rawContainerHeight: INITIAL_LAYOUT_VALUE,
  containerHeight: INITIAL_LAYOUT_VALUE,
  containerOffset: INITIAL_CONTAINER_LAYOUT.offset,
  handleHeight: INITIAL_LAYOUT_VALUE,
  footerHeight: INITIAL_LAYOUT_VALUE,
  contentHeight: INITIAL_LAYOUT_VALUE,
};

/**
 * A custom hook that manages and animates the layout state of a container,
 * typically used in bottom sheet components. It calculates the effective
 * container height by considering top and bottom insets, and updates the
 * animated state in response to layout changes. The hook supports both modal
 * and non-modal modes, and ensures the container's animated layout state
 * remains in sync with the actual layout measurements.
 *
 * @param containerLayoutState - A shared value representing the current container layout state.
 * @param topInset - The top inset value to be subtracted from the container height.
 * @param bottomInset - The bottom inset value to be subtracted from the container height.
 * @param modal - Optional flag indicating if the layout is in modal mode.
 * @param shouldOverrideHandleHeight - Optional flag to override the handle height in the layout state, only when handle is set to null.
 * @returns An object containing the animated layout state.
 */
export function useAnimatedLayout(
  containerLayoutState: SharedValue<ContainerLayoutState> | undefined,
  topInset: number,
  bottomInset: number,
  modal?: boolean,
  shouldOverrideHandleHeight?: boolean
) {
  //#region  variables
  const verticalInset = useMemo(
    () => topInset + bottomInset,
    [topInset, bottomInset]
  );
  const initialState = useMemo(() => {
    const _state = { ...INITIAL_STATE };

    if (shouldOverrideHandleHeight) {
      _state.handleHeight = 0;
    }

    return _state;
  }, [shouldOverrideHandleHeight]);
  //#endregion

  //#region state
  const [state] = useState(() => makeMutable(initialState));
  //#endregion

  //#region effects
  useAnimatedReaction(
    () => state.value.rawContainerHeight,
    (result, previous) => {
      if (result === previous) {
        return;
      }
      if (result === INITIAL_LAYOUT_VALUE) {
        return;
      }

      state.modify(_state => {
        'worklet';
        _state.containerHeight = modal ? result - verticalInset : result;
        return _state;
      });
    },
    [state, verticalInset, modal]
  );
  useAnimatedReaction(
    () => {
      if (!containerLayoutState) {
        return undefined;
      }
      const layout = containerLayoutState.get();
      return {
        height: layout.height,
        offset: layout.offset,
      };
    },
    (result, previous) => {
      if (!result || result.height === INITIAL_LAYOUT_VALUE) {
        return;
      }
      if (
        previous &&
        result.height === previous.height &&
        result.offset.top === previous.offset.top &&
        result.offset.bottom === previous.offset.bottom &&
        result.offset.left === previous.offset.left &&
        result.offset.right === previous.offset.right
      ) {
        return;
      }

      state.modify(_state => {
        'worklet';
        _state.containerHeight = modal
          ? result.height - verticalInset
          : result.height;
        _state.containerOffset = result.offset;
        return _state;
      });
    },
    [state, containerLayoutState, verticalInset, modal]
  );
  useEffect(() => {
    const subscription = Dimensions.addEventListener(
      'change',
      ({ window }: { window: ScaledSize }) => {
        state.modify(_state => {
          'worklet';
          _state.window = window;
          return _state;
        });
      }
    );

    return () => {
      subscription.remove();
      cancelAnimation(state);
    };
  }, [state]);
  //#endregion

  return state;
}
