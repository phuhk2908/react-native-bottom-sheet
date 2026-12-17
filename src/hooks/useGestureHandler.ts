import { useCallback } from 'react';
import {
  type PanGestureActiveEvent,
  type PanGestureDeactivateEvent,
  type PanGestureFinalizeEvent,
  State,
} from 'react-native-gesture-handler';
import type { SharedValue } from 'react-native-reanimated';
import { GESTURE_SOURCE } from '../constants';
import type {
  GestureDeactivateEventPayloadType,
  GestureEventHandlerCallbackType,
  GestureFinalizeEventPayloadType,
  GestureHandlersHookType,
} from '../types';

export const useGestureHandler: GestureHandlersHookType = (
  source: GESTURE_SOURCE,
  state: SharedValue<State>,
  gestureSource: SharedValue<GESTURE_SOURCE>,
  onStart: GestureEventHandlerCallbackType,
  onChange: GestureEventHandlerCallbackType,
  onEnd: GestureEventHandlerCallbackType<GestureDeactivateEventPayloadType>,
  onFinalize: GestureEventHandlerCallbackType<GestureFinalizeEventPayloadType>
) => {
  const handleOnStart = useCallback(
    (event: PanGestureActiveEvent) => {
      'worklet';
      state.value = State.ACTIVE;
      gestureSource.value = source;

      onStart(source, event);
    },
    [state, gestureSource, source, onStart]
  );

  const handleOnChange = useCallback(
    (event: PanGestureActiveEvent) => {
      'worklet';
      if (gestureSource.value !== source) {
        return;
      }

      state.value = State.ACTIVE;
      onChange(source, event);
    },
    [state, gestureSource, source, onChange]
  );

  const handleOnEnd = useCallback(
    (event: PanGestureDeactivateEvent) => {
      'worklet';
      if (gestureSource.value !== source) {
        return;
      }

      state.value = event.canceled ? State.CANCELLED : State.END;
      gestureSource.value = GESTURE_SOURCE.UNDETERMINED;

      onEnd(source, event);
    },
    [state, gestureSource, source, onEnd]
  );

  const handleOnFinalize = useCallback(
    (event: PanGestureFinalizeEvent) => {
      'worklet';
      if (gestureSource.value !== source) {
        return;
      }

      state.value = event.canceled ? State.CANCELLED : State.END;
      gestureSource.value = GESTURE_SOURCE.UNDETERMINED;

      onFinalize(source, event);
    },
    [state, gestureSource, source, onFinalize]
  );

  return {
    handleOnStart,
    handleOnChange,
    handleOnEnd,
    handleOnFinalize,
  };
};
