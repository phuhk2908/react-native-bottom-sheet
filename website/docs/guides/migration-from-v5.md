---
id: migration-from-v5
title: Migration from v5 to v6
sidebar_label: Migration from v5
description: Step-by-step guide to migrate from @gorhom/bottom-sheet v5 (Reanimated 3 / RNGH v2) to v6 (Reanimated 4 / RNGH v3).
image: /img/bottom-sheet-preview.gif
slug: /migration-from-v5
---

`@gorhom/bottom-sheet` **v6** targets React Native's **New Architecture (Fabric)** exclusively and upgrades the animation and gesture layers to **Reanimated 4**, **`react-native-worklets`**, and **React Native Gesture Handler v3 (Hook API)**.

> Apps on **React Native `<= 0.81`**, **Reanimated v3**, **RNGH v2**, or the **Old Architecture (Paper)** should stay on **v5** ([`master` branch](https://github.com/phuhk2908/react-native-bottom-sheet/tree/master)).

---

## 1. Minimum Requirements & Compatibility Matrix

- `react`: `>= 19.0.0`
- `react-native`: **`0.82` – `0.89`** (New Architecture / Fabric only; CI-verified on `0.89.1`)
- `react-native-reanimated`: `>= 4.0.0`
- `react-native-worklets`: `>= 0.7.0` (required, no longer optional)
- `react-native-gesture-handler`: `>= 3.0.0`

| React Native | `react-native-reanimated` | `react-native-worklets` | `react-native-gesture-handler` |
| :----------- | :------------------------ | :---------------------- | :----------------------------- |
| `0.82`       | `4.1.x` – `4.3.x`         | `0.7.x` – `0.8.x`       | `3.0.x`                        |
| `0.83`–`0.84`| `4.2.x` – `4.6.x`         | `0.7.x` – `0.12.x`      | `3.0.x` – `3.3.x`              |
| `0.85`–`0.86`| `4.3.x` – `4.7.x`         | `0.8.x` – `0.13.x`      | `3.0.x` – `3.5.x`              |
| `0.87`–`0.89`| `4.8.x`                   | `0.14.x`                | `3.4.x` – `3.5.x`              |

---

## 2. Upgrade Dependencies

Install `@gorhom/bottom-sheet` v6 alongside matching versions of `react-native-reanimated`, `react-native-worklets`, and `react-native-gesture-handler`:

```bash
# npm
npm install react-native-reanimated react-native-worklets react-native-gesture-handler

# pnpm
pnpm add react-native-reanimated react-native-worklets react-native-gesture-handler

# bun
bun add react-native-reanimated react-native-worklets react-native-gesture-handler

# yarn
yarn add react-native-reanimated react-native-worklets react-native-gesture-handler

# Expo
npx expo install react-native-reanimated react-native-worklets react-native-gesture-handler
```

After updating native packages, regenerate native projects:
- **iOS:** `cd ios && pod install`
- **Android:** `./gradlew clean`

---

## 3. Update `babel.config.js`

Replace `'react-native-reanimated/plugin'` with `'react-native-worklets/plugin'` (keep it last in `plugins`), then restart Metro with `--reset-cache`:

```js title="babel.config.js"
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: ['react-native-worklets/plugin'],
};
```

---

## 4. Reanimated 3 → 4 Application Changes

- **Spring animation configs (`energyThreshold`):** `restDisplacementThreshold` and `restSpeedThreshold` were removed from `SpringConfig` in Reanimated 4 and v6. Use `energyThreshold` instead:

```ts
const animationConfigs = useBottomSheetSpringConfigs({
  damping: 80,
  overshootClamping: true,
  stiffness: 500,
  energyThreshold: 0.01,
});
```

- **SharedValue type & hook deps:** Replace `Animated.SharedValue<T>` with `import type { SharedValue } from 'react-native-reanimated'`, and pass `sharedValue` (not `sharedValue.value`) in `useAnimatedStyle` / `useDerivedValue` dependency arrays.
- **Thread scheduling:** Replace `runOnJS` / `runOnUI` from `react-native-reanimated` with `scheduleOnRN` / `scheduleOnUI` from `react-native-worklets`.

---

## 5. RNGH v2 → v3 Hook API Migration

v6 uses RNGH v3 hooks (`usePanGesture`, `useTapGesture`, `useNativeGesture`) internally. **RNGH v3 does not allow mixing v2 builder gestures/refs (`Gesture.Pan()`, `Gesture.Tap()`, `Gesture.Native()`) with v3 hook gestures.**

### `simultaneousHandlers` and `waitFor`

Pass RNGH v3 gesture objects created with `useNativeGesture`, `usePanGesture`, `useTapGesture`, or `useSimultaneousGestures`:

```tsx
import React from 'react';
import { GestureDetector, useNativeGesture } from 'react-native-gesture-handler';
import BottomSheet from '@gorhom/bottom-sheet';

function Example() {
  const externalGesture = useNativeGesture();

  return (
    <BottomSheet
      simultaneousHandlers={externalGesture}
      waitFor={externalGesture}
    >
      <GestureDetector gesture={externalGesture}>
        {/* content */}
      </GestureDetector>
    </BottomSheet>
  );
}
```

### Custom `gestureEventsHandlersHook`

If you supply a custom `gestureEventsHandlersHook`:
- `handleOnStart` and `handleOnChange` receive `PanGestureActiveEvent` (`GestureEventPayloadType`).
- `handleOnEnd` receives `PanGestureDeactivateEvent` (`GestureDeactivateEventPayloadType`), where `event.canceled` replaces legacy `state` / `didSucceed`.
- `handleOnFinalize` receives `PanGestureFinalizeEvent` (`GestureFinalizeEventPayloadType`).

---

## 6. Common Migration Pitfalls

- **"Cannot mix v2 and v3 gestures" / gesture relations ignored:** Ensure all gestures passed to `simultaneousHandlers` or `waitFor` are created with RNGH v3 hooks, not `Gesture.*` builders.
- **Worklets / Babel errors at runtime:** Verify `'react-native-worklets/plugin'` is listed in `babel.config.js` and restart Metro with `--reset-cache`.
- **Native build errors on iOS/Android:** Confirm New Architecture is enabled and `react-native-worklets` matches the minor version required by your installed `react-native-reanimated`.
