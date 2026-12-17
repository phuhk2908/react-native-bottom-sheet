# Migrating to `@gorhom/bottom-sheet` v6

`@gorhom/bottom-sheet` v6 targets React Native's **New Architecture** exclusively with **Reanimated 4**, **`react-native-worklets`**, and **React Native Gesture Handler v3 (Hook API)**.

## 1. Minimum Peer Requirements

- `react`: `>= 19.0.0`
- `react-native`: **`0.82` – `0.89`** (New Architecture / Fabric only; CI-verified on `0.89.1`)
- `react-native-reanimated`: `>= 4.0.0`
- `react-native-worklets`: `>= 0.7.0` (now required, no longer optional)
- `react-native-gesture-handler`: `>= 3.0.0` (requires React Native `>= 0.82`)

> Apps on React Native `<= 0.81`, Reanimated v3, RNGH v2, or the Old Architecture (Paper) should stay on `v5` ([`master` branch](https://github.com/phuhk2908/react-native-bottom-sheet/tree/master)).

### Compatibility Matrix

| React Native | `react-native-reanimated` | `react-native-worklets` | `react-native-gesture-handler` |
| :----------- | :------------------------ | :---------------------- | :----------------------------- |
| `0.82`       | `4.1.x` – `4.3.x`         | `0.7.x` – `0.8.x`       | `3.0.x`                        |
| `0.83`–`0.84`| `4.2.x` – `4.6.x`         | `0.7.x` – `0.12.x`      | `3.0.x` – `3.3.x`              |
| `0.85`–`0.86`| `4.3.x` – `4.7.x`         | `0.8.x` – `0.13.x`      | `3.0.x` – `3.5.x`              |
| `0.87`–`0.89`| `4.8.x`                   | `0.14.x`                | `3.4.x` – `3.5.x`              |

## 2. Babel Configuration

Use `'react-native-worklets/plugin'` instead of `'react-native-reanimated/plugin'`:

```js
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: ['react-native-worklets/plugin'],
};
```

## 3. RNGH v3 Hook API (`simultaneousHandlers` & `waitFor`)

v6 migrates all internal gestures from RNGH v2 builders (`Gesture.Pan()`, `Gesture.Tap()`, `Gesture.Native()`) to RNGH v3 hooks (`usePanGesture`, `useTapGesture`, `useNativeGesture`).

- RNGH v3 does not allow mixing v2 builder gestures/refs with v3 hook gestures.
- `simultaneousHandlers` and `waitFor` props on `<BottomSheet>` / `<BottomSheetModal>` now accept RNGH v3 gesture objects (`simultaneousWith` / `requireToFail` types) created via `usePanGesture`, `useTapGesture`, `useNativeGesture`, or `useSimultaneousGestures`:

```tsx
import { useNativeGesture } from 'react-native-gesture-handler';
import BottomSheet from '@gorhom/bottom-sheet';

const externalGesture = useNativeGesture();

<BottomSheet simultaneousHandlers={externalGesture} waitFor={externalGesture}>
  ...
</BottomSheet>;
```

- Custom `gestureEventsHandlersHook` implementations now follow RNGH v3 callback semantics:
  - `handleOnStart` and `handleOnChange` receive `PanGestureActiveEvent` (`onActivate` / `onUpdate`).
  - `handleOnEnd` and `handleOnFinalize` receive `PanGestureDeactivateEvent` / `PanGestureFinalizeEvent` (`{ canceled: boolean }` instead of v2 `state` / `didSucceed`).

## 4. Removed Deprecated Reanimated 3 Animation Fields

- `restDisplacementThreshold` and `restSpeedThreshold` have been removed from `SpringConfig`. Use `energyThreshold` instead.
