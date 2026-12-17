import { beforeEach, describe, expect, it, jest } from '@jest/globals';

describe('worklets utility', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  it('re-exports scheduleOnRN and scheduleOnUI from react-native-worklets', () => {
    const workletsScheduleOnRN = jest.fn();
    const workletsScheduleOnUI = jest.fn();

    jest.doMock('react-native-worklets', () => ({
      scheduleOnRN: workletsScheduleOnRN,
      scheduleOnUI: workletsScheduleOnUI,
    }));

    jest.isolateModules(() => {
      const {
        scheduleOnRN,
        scheduleOnUI,
      } = require('../src/utilities/worklets');

      expect(scheduleOnRN).toBe(workletsScheduleOnRN);
      expect(scheduleOnUI).toBe(workletsScheduleOnUI);

      const callback = jest.fn();
      const worklet = jest.fn();

      scheduleOnRN(callback, 'a', 1);
      scheduleOnUI(worklet, 'b', 2);

      expect(workletsScheduleOnRN).toHaveBeenCalledWith(callback, 'a', 1);
      expect(workletsScheduleOnUI).toHaveBeenCalledWith(worklet, 'b', 2);
    });
  });
});
