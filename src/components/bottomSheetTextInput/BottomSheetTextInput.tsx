import React, {
  type ComponentRef,
  forwardRef,
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import { TextInput as RNTextInput } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import { useBottomSheetInternal } from '../../hooks';
import { findNodeHandle } from '../../utilities';
import type { BottomSheetTextInputProps } from './types';

const BottomSheetTextInputComponent = forwardRef<
  ComponentRef<typeof RNTextInput> | undefined,
  BottomSheetTextInputProps
>(({ onFocus, onBlur, ...rest }, providedRef) => {
  //#region refs
  const ref = useRef<ComponentRef<typeof RNTextInput>>(null);
  //#endregion

  //#region hooks
  const { animatedKeyboardState, textInputNodesRef } = useBottomSheetInternal();
  //#endregion

  //#region callbacks
  const handleOnFocus: NonNullable<BottomSheetTextInputProps['onFocus']> =
    useCallback(
      args => {
        animatedKeyboardState.set(state => ({
          ...state,
          target: args.nativeEvent.target,
        }));
        if (onFocus) {
          onFocus(args);
        }
      },
      [onFocus, animatedKeyboardState]
    );
  const handleOnBlur: NonNullable<BottomSheetTextInputProps['onBlur']> =
    useCallback(
      args => {
        const keyboardState = animatedKeyboardState.get();
        const currentFocusedInput = findNodeHandle(
          RNTextInput.State.currentlyFocusedInput() as unknown as Parameters<
            typeof findNodeHandle
          >[0]
        );

        /**
         * we need to make sure that we only remove the target
         * if the target belong to the current component and
         * if the currently focused input is not in the targets set.
         */
        const shouldRemoveCurrentTarget =
          keyboardState.target === args.nativeEvent.target;
        const shouldIgnoreBlurEvent =
          currentFocusedInput &&
          textInputNodesRef.current.has(currentFocusedInput);

        if (shouldRemoveCurrentTarget && !shouldIgnoreBlurEvent) {
          animatedKeyboardState.set(state => ({
            ...state,
            target: undefined,
          }));
        }

        if (onBlur) {
          onBlur(args);
        }
      },
      [onBlur, animatedKeyboardState, textInputNodesRef]
    );
  //#endregion

  //#region effects
  useEffect(() => {
    const componentNode = findNodeHandle(
      ref.current as unknown as Parameters<typeof findNodeHandle>[0]
    );
    if (!componentNode) {
      return;
    }

    if (!textInputNodesRef.current.has(componentNode)) {
      textInputNodesRef.current.add(componentNode);
    }

    return () => {
      const keyboardState = animatedKeyboardState.get();
      /**
       * remove the keyboard state target if it belong
       * to the current component.
       */
      if (keyboardState.target === componentNode) {
        animatedKeyboardState.set(state => ({
          ...state,
          target: undefined,
        }));
      }

      if (textInputNodesRef.current.has(componentNode)) {
        textInputNodesRef.current.delete(componentNode);
      }
    };
  }, [textInputNodesRef, animatedKeyboardState]);
  useImperativeHandle(providedRef, () => ref.current ?? undefined, []);
  //#endregion

  return (
    <TextInput
      ref={ref}
      onFocus={handleOnFocus}
      onBlur={handleOnBlur}
      {...rest}
    />
  );
});

const BottomSheetTextInput = memo(BottomSheetTextInputComponent);
BottomSheetTextInput.displayName = 'BottomSheetTextInput';

export default BottomSheetTextInput;
