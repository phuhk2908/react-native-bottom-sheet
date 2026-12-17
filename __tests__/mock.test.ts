import { beforeEach, describe, expect, it, jest } from '@jest/globals';

const stubRN = {
  TextInput: () => null,
  ScrollView: () => null,
  SectionList: () => null,
  FlatList: () => null,
  VirtualizedList: () => null,
  TouchableOpacity: () => null,
  TouchableHighlight: () => null,
  TouchableWithoutFeedback: () => null,
};

function loadMock() {
  jest.resetModules();
  jest.doMock('react-native', () => stubRN);
  let loaded: typeof import('../mock') | undefined;
  jest.isolateModules(() => {
    loaded = require('../mock');
  });
  if (!loaded) {
    throw new Error('Failed to load mock module');
  }
  return loaded;
}

describe('@gorhom/bottom-sheet/mock', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  it('loads without TDZ errors and exposes expected components, hooks, enums, and constants', () => {
    const mock = loadMock();

    expect(typeof mock.BottomSheetView).toBe('function');
    expect(typeof mock.BottomSheetDraggableView).toBe('function');
    expect(typeof mock.BottomSheetFooter).toBe('function');
    expect(typeof mock.BottomSheetFooterContainer).toBe('function');
    expect(typeof mock.BottomSheetModalProvider).toBe('function');
    expect(typeof mock.BottomSheetModal).toBe('function');
    expect(typeof mock.BottomSheetBackdrop).toBe('function');
    expect(typeof mock.BottomSheetHandle).toBe('function');
    expect(typeof mock.default).toBe('function');
    expect(typeof mock.enableLogging).toBe('function');
    expect(typeof mock.createBottomSheetScrollableComponent).toBe('function');

    expect(mock.BottomSheetTextInput).toBe(stubRN.TextInput);
    expect(mock.BottomSheetScrollView).toBe(stubRN.ScrollView);
    expect(mock.BottomSheetSectionList).toBe(stubRN.SectionList);
    expect(mock.BottomSheetFlatList).toBe(stubRN.FlatList);
    expect(mock.BottomSheetFlashList).toBe(stubRN.FlatList);
    expect(mock.BottomSheetVirtualizedList).toBe(stubRN.VirtualizedList);
    expect(mock.TouchableOpacity).toBe(stubRN.TouchableOpacity);
    expect(mock.TouchableHighlight).toBe(stubRN.TouchableHighlight);
    expect(mock.TouchableWithoutFeedback).toBe(stubRN.TouchableWithoutFeedback);

    expect(mock.KEYBOARD_DISMISS_THRESHOLD).toBe(12.5);
    expect(mock.SCROLLABLE_DECELERATION_RATE_MAPPER).toEqual({
      [mock.SCROLLABLE_STATUS.UNDETERMINED]: 0,
      [mock.SCROLLABLE_STATUS.LOCKED]: 0,
      [mock.SCROLLABLE_STATUS.UNLOCKED]: 1,
    });
    expect(mock.SCROLLABLE_STATE).toBe(mock.SCROLLABLE_STATUS);
    expect(mock.ANIMATION_STATE).toBe(mock.ANIMATION_STATUS);
    expect(mock.KEYBOARD_STATE).toBe(mock.KEYBOARD_STATUS);
    expect(mock.GESTURE_SOURCE.CONTENT).toBe(3);
    expect(mock.SHEET_STATE.OPENED).toBe(1);
    expect(mock.ANIMATION_METHOD.SPRING).toBe(1);
    expect(mock.SNAP_POINT_TYPE.DYNAMIC).toBe(1);
    expect(mock.MODAL_STACK_BEHAVIOR.switch).toBe('switch');
  });

  it('implements BottomSheet class component and imperative methods', () => {
    const mock = loadMock();
    const BottomSheet = mock.default;
    const sheet = new BottomSheet({ children: 'sheet-content' });

    expect(sheet.render()).toBe('sheet-content');
    expect(() => {
      sheet.snapToIndex(0);
      sheet.snapToPosition(100);
      sheet.expand();
      sheet.collapse();
      sheet.close();
      sheet.forceClose();
    }).not.toThrow();
  });

  it('implements BottomSheetModal present, render-prop children, and dismiss/close cleanup', () => {
    const mock = loadMock();
    const { BottomSheetModal } = mock;

    const plainModal = new BottomSheetModal({ children: 'plain-modal' });
    expect(plainModal.render()).toBe('plain-modal');

    const renderProp = jest.fn(({ data }: { data: unknown }) => ({
      renderedData: data,
    }));
    const dataModal = new BottomSheetModal({ children: renderProp });

    dataModal.present({ id: 42 });
    expect(dataModal.data).toEqual({ id: 42 });
    const rendered = dataModal.render() as {
      type: unknown;
      props: { data: unknown };
    };
    expect(rendered.type).toBe(renderProp);
    expect(rendered.props).toEqual({ data: { id: 42 } });

    dataModal.dismiss();
    expect(dataModal.data).toBeNull();

    dataModal.present('hello');
    dataModal.close();
    expect(dataModal.data).toBeNull();

    dataModal.present('world');
    dataModal.forceClose();
    expect(dataModal.data).toBeNull();
  });

  it('provides working hook mocks and internal context proxies', () => {
    const mock = loadMock();

    expect(mock.BottomSheetModalProvider({ children: 'children' })).toBe(
      'children'
    );
    expect(mock.BottomSheetDraggableView({ children: 'drag' })).toBe('drag');
    expect(mock.BottomSheetFooter({ children: 'footer' })).toBe('footer');
    expect(mock.BottomSheetFooterContainer({ children: 'fc' })).toBe('fc');

    const sheet = mock.useBottomSheet();
    expect(sheet.animatedIndex.get()).toBe(0);
    expect(sheet.animatedPosition.value).toBe(0);
    expect(typeof sheet.snapToIndex).toBe('function');

    const modal = mock.useBottomSheetModal();
    expect(typeof modal.dismiss).toBe('function');
    expect(typeof modal.dismissAll).toBe('function');

    const customCfg = { duration: 150 };
    expect(mock.useBottomSheetSpringConfigs(customCfg)).toBe(customCfg);
    expect(mock.useBottomSheetTimingConfigs(customCfg)).toBe(customCfg);

    const scrollHandlers = mock.useScrollEventsHandlersDefault();
    expect(Object.keys(scrollHandlers)).toEqual([
      'handleOnScroll',
      'handleOnBeginDrag',
      'handleOnEndDrag',
      'handleOnMomentumBegin',
      'handleOnMomentumEnd',
    ]);

    const gestureHandlers = mock.useGestureEventsHandlersDefault();
    expect(Object.keys(gestureHandlers)).toEqual([
      'handleOnStart',
      'handleOnChange',
      'handleOnEnd',
      'handleOnFinalize',
    ]);

    const bothHandlers = mock.useBottomSheetGestureHandlers();
    expect(Object.keys(bothHandlers.contentPanGestureHandler)).toEqual(
      Object.keys(gestureHandlers)
    );
    expect(Object.keys(bothHandlers.handlePanGestureHandler)).toEqual(
      Object.keys(gestureHandlers)
    );

    const scrollHook = mock.useScrollHandler();
    expect(scrollHook.scrollableRef).toEqual({ current: null });
    expect(scrollHook.scrollableContentOffsetY.value).toBe(0);

    const dynamic = mock.useBottomSheetDynamicSnapPoints();
    expect(dynamic.animatedSnapPoints.value).toBe(0);
    expect(typeof dynamic.handleContentLayout).toBe('function');

    const CustomScrollable = () => null;
    expect(
      mock.createBottomSheetScrollableComponent(
        mock.SCROLLABLE_TYPE.SCROLLVIEW,
        CustomScrollable
      )
    ).toBe(CustomScrollable);
    expect(mock.useBottomSheetScrollableCreator()({ children: 'ok' })).toBe(
      'ok'
    );

    const internal = mock.useBottomSheetInternal();
    expect(typeof internal.animateToPosition).toBe('function');
    expect(internal.animatedPosition.value).toBe(0);
    expect(internal.animatedPosition.get()).toBe(0);

    const modalInternal = mock.useBottomSheetModalInternal();
    expect(typeof modalInternal.mountSheet).toBe('function');
    expect(modalInternal.someFutureSharedValue.value).toBe(0);
  });
});
