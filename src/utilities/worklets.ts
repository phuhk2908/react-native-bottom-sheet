import * as Reanimated from 'react-native-reanimated';

type ScheduleOnRN = <Args extends unknown[], ReturnValue>(
  fun: (...args: Args) => ReturnValue,
  ...args: Args
) => void;

type ScheduleOnUI = <Args extends unknown[], ReturnValue>(
  worklet: (...args: Args) => ReturnValue,
  ...args: Args
) => void;

type CurriedRunOn = <Args extends unknown[], ReturnValue>(
  fun: (...args: Args) => ReturnValue
) => (...args: Args) => void;

const reanimatedModule = Reanimated as unknown as {
  runOnJS?: CurriedRunOn;
  runOnUI?: CurriedRunOn;
};

let workletsScheduleOnRN: ScheduleOnRN | undefined;
let workletsScheduleOnUI: ScheduleOnUI | undefined;
let workletsRunOnJS: CurriedRunOn | undefined;
let workletsRunOnUI: CurriedRunOn | undefined;

try {
  // Optional require so Reanimated 3 consumers do not need `react-native-worklets`.
  const worklets = require('react-native-worklets') as {
    scheduleOnRN?: ScheduleOnRN;
    scheduleOnUI?: ScheduleOnUI;
    runOnJS?: CurriedRunOn;
    runOnUI?: CurriedRunOn;
  };
  workletsScheduleOnRN = worklets.scheduleOnRN;
  workletsScheduleOnUI = worklets.scheduleOnUI;
  workletsRunOnJS = worklets.runOnJS;
  workletsRunOnUI = worklets.runOnUI;
} catch {
  // `react-native-worklets` is not installed (Reanimated 3).
}

const fallbackRunOnJS = workletsRunOnJS ?? reanimatedModule.runOnJS;
const fallbackRunOnUI = workletsRunOnUI ?? reanimatedModule.runOnUI;

const fallbackScheduleOnRN: ScheduleOnRN = (fun, ...args) => {
  'worklet';
  if (fallbackRunOnJS) {
    fallbackRunOnJS(fun)(...args);
  }
};

const fallbackScheduleOnUI: ScheduleOnUI = (worklet, ...args) => {
  if (fallbackRunOnUI) {
    fallbackRunOnUI(worklet)(...args);
  }
};

export const scheduleOnRN: ScheduleOnRN =
  workletsScheduleOnRN ?? fallbackScheduleOnRN;

export const scheduleOnUI: ScheduleOnUI =
  workletsScheduleOnUI ?? fallbackScheduleOnUI;
