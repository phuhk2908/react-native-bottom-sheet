import { beforeEach, describe, expect, it, jest } from '@jest/globals';

const MockState = {
  UNDETERMINED: 0,
  FAILED: 1,
  BEGAN: 2,
  CANCELLED: 3,
  ACTIVE: 4,
  END: 5,
} as const;

function loadUseGestureHandler() {
  jest.resetModules();

  jest.doMock('react', () => ({
    useCallback: <T>(fn: T) => fn,
  }));
  jest.doMock('react-native', () => ({
    Platform: {
      OS: 'ios',
      select: (spec: Record<string, unknown>) => spec.ios ?? spec.default,
    },
  }));
  jest.doMock('react-native-reanimated', () => ({
    Easing: { out: jest.fn(() => 'eased'), exp: 'exp' },
  }));
  jest.doMock('react-native-gesture-handler', () => ({
    State: MockState,
  }));

  let mod: typeof import('../src/hooks/useGestureHandler') | undefined;
  let constantsMod: typeof import('../src/constants') | undefined;
  jest.isolateModules(() => {
    mod = require('../src/hooks/useGestureHandler');
    constantsMod = require('../src/constants');
  });

  if (!mod || !constantsMod) {
    throw new Error('Failed to load useGestureHandler or constants');
  }

  return {
    useGestureHandler: mod.useGestureHandler,
    GESTURE_SOURCE: constantsMod.GESTURE_SOURCE,
  };
}

function createEvent(overrides: Record<string, unknown> = {}) {
  return {
    handlerTag: 1,
    numberOfPointers: 1,
    pointerType: 0,
    x: 0,
    y: 0,
    absoluteX: 0,
    absoluteY: 0,
    stylusData: {},
    changeX: 0,
    changeY: 0,
    translationX: 0,
    translationY: 0,
    velocityX: 0,
    velocityY: 0,
    canceled: false,
    ...overrides,
  };
}

describe('useGestureHandler (RNGH v3 events)', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  it('activates state and sets gestureSource on handleOnStart', () => {
    const { useGestureHandler, GESTURE_SOURCE } = loadUseGestureHandler();
    const state = { value: MockState.UNDETERMINED };
    const gestureSource = { value: GESTURE_SOURCE.UNDETERMINED };
    const onStart = jest.fn();
    const onChange = jest.fn();
    const onEnd = jest.fn();
    const onFinalize = jest.fn();

    const handlers = useGestureHandler(
      GESTURE_SOURCE.CONTENT,
      state as never,
      gestureSource as never,
      onStart,
      onChange,
      onEnd,
      onFinalize
    );

    const event = createEvent({ translationY: 12 });
    handlers.handleOnStart(event as never);

    expect(state.value).toBe(MockState.ACTIVE);
    expect(gestureSource.value).toBe(GESTURE_SOURCE.CONTENT);
    expect(onStart).toHaveBeenCalledWith(GESTURE_SOURCE.CONTENT, event);
  });

  it('processes handleOnChange only for the active gestureSource', () => {
    const { useGestureHandler, GESTURE_SOURCE } = loadUseGestureHandler();
    const state = { value: MockState.UNDETERMINED };
    const gestureSource = { value: GESTURE_SOURCE.HANDLE };
    const onChange = jest.fn();

    const contentHandlers = useGestureHandler(
      GESTURE_SOURCE.CONTENT,
      state as never,
      gestureSource as never,
      jest.fn(),
      onChange,
      jest.fn(),
      jest.fn()
    );

    const event = createEvent({ translationY: 20 });
    contentHandlers.handleOnChange(event as never);
    expect(onChange).not.toHaveBeenCalled();

    gestureSource.value = GESTURE_SOURCE.CONTENT;
    contentHandlers.handleOnChange(event as never);
    expect(state.value).toBe(MockState.ACTIVE);
    expect(onChange).toHaveBeenCalledWith(GESTURE_SOURCE.CONTENT, event);
  });

  it('maps event.canceled in handleOnEnd and handleOnFinalize to State.CANCELLED or State.END', () => {
    const { useGestureHandler, GESTURE_SOURCE } = loadUseGestureHandler();
    const state = { value: MockState.ACTIVE };
    const gestureSource = { value: GESTURE_SOURCE.HANDLE };
    const onEnd = jest.fn();
    const onFinalize = jest.fn();

    const handlers = useGestureHandler(
      GESTURE_SOURCE.HANDLE,
      state as never,
      gestureSource as never,
      jest.fn(),
      jest.fn(),
      onEnd,
      onFinalize
    );

    const endEvent = createEvent({ canceled: false });
    handlers.handleOnEnd(endEvent as never);
    expect(state.value).toBe(MockState.END);
    expect(gestureSource.value).toBe(GESTURE_SOURCE.UNDETERMINED);
    expect(onEnd).toHaveBeenCalledWith(GESTURE_SOURCE.HANDLE, endEvent);

    state.value = MockState.ACTIVE;
    gestureSource.value = GESTURE_SOURCE.HANDLE;
    const canceledEndEvent = createEvent({ canceled: true });
    handlers.handleOnEnd(canceledEndEvent as never);
    expect(state.value).toBe(MockState.CANCELLED);
    expect(gestureSource.value).toBe(GESTURE_SOURCE.UNDETERMINED);

    state.value = MockState.ACTIVE;
    gestureSource.value = GESTURE_SOURCE.HANDLE;
    const finalizeCanceledEvent = createEvent({ canceled: true });
    handlers.handleOnFinalize(finalizeCanceledEvent as never);
    expect(state.value).toBe(MockState.CANCELLED);
    expect(gestureSource.value).toBe(GESTURE_SOURCE.UNDETERMINED);
    expect(onFinalize).toHaveBeenCalledWith(
      GESTURE_SOURCE.HANDLE,
      finalizeCanceledEvent
    );

    // Ignores finalize when gestureSource does not match
    const otherHandlers = useGestureHandler(
      GESTURE_SOURCE.CONTENT,
      state as never,
      gestureSource as never,
      jest.fn(),
      jest.fn(),
      jest.fn(),
      onFinalize
    );
    otherHandlers.handleOnFinalize(createEvent({ canceled: false }) as never);
    expect(onFinalize).toHaveBeenCalledTimes(1);
  });
});
