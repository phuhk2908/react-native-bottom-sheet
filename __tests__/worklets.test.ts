import { beforeEach, describe, expect, it, jest } from '@jest/globals';

describe('worklets utility adapter', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  it('uses scheduleOnRN and scheduleOnUI from react-native-worklets on Reanimated 4', () => {
    const workletsScheduleOnRN = jest.fn();
    const workletsScheduleOnUI = jest.fn();
    const reanimatedRunOnJS = jest.fn(() => jest.fn());
    const reanimatedRunOnUI = jest.fn(() => jest.fn());

    jest.doMock('react-native-worklets', () => ({
      scheduleOnRN: workletsScheduleOnRN,
      scheduleOnUI: workletsScheduleOnUI,
    }));
    jest.doMock('react-native-reanimated', () => ({
      runOnJS: reanimatedRunOnJS,
      runOnUI: reanimatedRunOnUI,
    }));

    jest.isolateModules(() => {
      const {
        scheduleOnRN,
        scheduleOnUI,
      } = require('../src/utilities/worklets');

      const callback = jest.fn();
      const worklet = jest.fn();

      scheduleOnRN(callback, 'a', 1);
      scheduleOnUI(worklet, 'b', 2);

      expect(workletsScheduleOnRN).toHaveBeenCalledWith(callback, 'a', 1);
      expect(workletsScheduleOnUI).toHaveBeenCalledWith(worklet, 'b', 2);
      expect(reanimatedRunOnJS).not.toHaveBeenCalled();
      expect(reanimatedRunOnUI).not.toHaveBeenCalled();
    });
  });

  it('falls back to legacy curried runOnJS and runOnUI from react-native-worklets', () => {
    const innerJS = jest.fn();
    const innerUI = jest.fn();
    const workletsRunOnJS = jest.fn(() => innerJS);
    const workletsRunOnUI = jest.fn(() => innerUI);

    jest.doMock('react-native-worklets', () => ({
      runOnJS: workletsRunOnJS,
      runOnUI: workletsRunOnUI,
    }));
    jest.doMock('react-native-reanimated', () => ({
      runOnJS: jest.fn(),
      runOnUI: jest.fn(),
    }));

    jest.isolateModules(() => {
      const {
        scheduleOnRN,
        scheduleOnUI,
      } = require('../src/utilities/worklets');

      const callback = jest.fn();
      const worklet = jest.fn();

      scheduleOnRN(callback, 'x');
      scheduleOnUI(worklet, 'y');

      expect(workletsRunOnJS).toHaveBeenCalledWith(callback);
      expect(innerJS).toHaveBeenCalledWith('x');
      expect(workletsRunOnUI).toHaveBeenCalledWith(worklet);
      expect(innerUI).toHaveBeenCalledWith('y');
    });
  });

  it('falls back to Reanimated 3 runOnJS and runOnUI when react-native-worklets is missing', () => {
    const innerJS = jest.fn();
    const innerUI = jest.fn();
    const reanimatedRunOnJS = jest.fn(() => innerJS);
    const reanimatedRunOnUI = jest.fn(() => innerUI);

    jest.doMock('react-native-worklets', () => {
      throw new Error("Cannot find module 'react-native-worklets'");
    });
    jest.doMock('react-native-reanimated', () => ({
      runOnJS: reanimatedRunOnJS,
      runOnUI: reanimatedRunOnUI,
    }));

    jest.isolateModules(() => {
      const {
        scheduleOnRN,
        scheduleOnUI,
      } = require('../src/utilities/worklets');

      const callback = jest.fn();
      const worklet = jest.fn();

      scheduleOnRN(callback, 1, 2);
      scheduleOnUI(worklet, 3, 4);

      expect(reanimatedRunOnJS).toHaveBeenCalledWith(callback);
      expect(innerJS).toHaveBeenCalledWith(1, 2);
      expect(reanimatedRunOnUI).toHaveBeenCalledWith(worklet);
      expect(innerUI).toHaveBeenCalledWith(3, 4);
    });
  });

  it('does not throw when neither package provides worklet scheduling functions', () => {
    jest.doMock('react-native-worklets', () => ({}));
    jest.doMock('react-native-reanimated', () => ({}));

    jest.isolateModules(() => {
      const {
        scheduleOnRN,
        scheduleOnUI,
      } = require('../src/utilities/worklets');

      const callback = jest.fn();
      const worklet = jest.fn();

      expect(() => scheduleOnRN(callback, 1)).not.toThrow();
      expect(() => scheduleOnUI(worklet, 1)).not.toThrow();
      expect(callback).not.toHaveBeenCalled();
      expect(worklet).not.toHaveBeenCalled();
    });
  });
});
