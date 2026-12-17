---
id: troubleshooting
title: Troubleshooting
description: Bottom Sheet troubleshooting.
image: /img/bottom-sheet-preview.gif
slug: /troubleshooting
hide_table_of_contents: true
---

This section outlines common issues encountered when using React Native Bottom Sheet v6 with Reanimated 4 and Gesture Handler v3.

## Pressables / Touchables are not working on Android

Because Bottom Sheet wraps content and handle with RNGH v3 `GestureDetector` (`usePanGesture`), standard touchables may conflict with sheet gestures.

To resolve this issue, use the touchables re-exported by this library:

```tsx
import {
  TouchableOpacity,
  TouchableHighlight,
  TouchableWithoutFeedback,
} from '@gorhom/bottom-sheet';
```

## Adding horizontal FlatList or ScrollView is not working properly on Android

When nesting horizontal scrollables inside Bottom Sheet, import `ScrollView` & `FlatList` from `react-native-gesture-handler` instead of `react-native`:

```tsx
import {
  ScrollView,
  FlatList,
} from 'react-native-gesture-handler';
```

## My component gesture interaction conflicts with Bottom Sheet interactions

In RNGH v3 (v6), wrap the conflicting native component with a `useNativeGesture({ disallowInterruption: true })` hook and `<GestureDetector>`:

```tsx
import {
  GestureDetector,
  useNativeGesture,
} from 'react-native-gesture-handler';

const nativeGesture = useNativeGesture({
  disallowInterruption: true,
});

<GestureDetector gesture={nativeGesture}>
  <AwesomeComponent />
</GestureDetector>;
```

## Mixing RNGH v2 builder gestures with v6 (`simultaneousHandlers` / `waitFor`)

RNGH v3 does **not** allow mixing legacy v2 `Gesture.Pan()` / `Gesture.Tap()` / `Gesture.Native()` builders with v3 hook gestures. Always pass gestures created with `usePanGesture`, `useTapGesture`, `useNativeGesture`, or `useSimultaneousGestures`.

## Worklet errors or missing Babel plugin

Verify `'react-native-worklets/plugin'` is present in `babel.config.js` (at the end of `plugins`) and restart Metro with `--reset-cache`.
