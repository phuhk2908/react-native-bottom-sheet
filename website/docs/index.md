---
id: index
title: Bottom Sheet
hide_title: true
sidebar_label: Bottom Sheet
description: A performant interactive bottom sheet with fully configurable options 🚀
image: /img/bottom-sheet-preview.gif
slug: /
---

<head>
  <title>React Native Bottom Sheet</title>
</head>

# React Native Bottom Sheet

[![Reanimated v4 & RNGH v3 version](https://img.shields.io/github/package-json/v/gorhom/react-native-bottom-sheet/v6?label=v6%20Reanimated%20v4&style=flat-square)](https://www.npmjs.com/package/@gorhom/bottom-sheet) [![Reanimated v3 & v4 version](https://img.shields.io/github/package-json/v/gorhom/react-native-bottom-sheet/master?label=v5%20Reanimated%20v3%20%26%20v4&style=flat-square)](https://www.npmjs.com/package/@gorhom/bottom-sheet) [![Reanimated v2 version](https://img.shields.io/github/package-json/v/gorhom/react-native-bottom-sheet/v4?label=Reanimated%20v2&style=flat-square)](https://www.npmjs.com/package/@gorhom/bottom-sheet) [![Reanimated v1 version](https://img.shields.io/github/package-json/v/gorhom/react-native-bottom-sheet/v2?label=Reanimated%20v1&style=flat-square)](https://www.npmjs.com/package/@gorhom/bottom-sheet)<br />
[![license](https://img.shields.io/npm/l/@gorhom/bottom-sheet?style=flat-square)](https://www.npmjs.com/package/@gorhom/bottom-sheet) [![npm](https://img.shields.io/badge/types-included-blue?style=flat-square)](https://www.npmjs.com/package/@gorhom/bottom-sheet) [![runs with expo](https://img.shields.io/badge/Runs%20with%20Expo-4630EB.svg?style=flat-square&logo=EXPO&labelColor=f3f3f3&logoColor=000)](https://expo.io/) <br /> ![NPM Downloads](https://img.shields.io/npm/dw/%40gorhom%2Fbottom-sheet?style=flat-square)

A performant interactive bottom sheet with fully configurable options 🚀

import useBaseUrl from "@docusaurus/useBaseUrl";
import Video from "@theme/Video";

<Video
	title="React Native Bottom Sheet"
	url={useBaseUrl("video/bottom-sheet-preview.mp4")}
	img={useBaseUrl("img/bottom-sheet-preview.gif")}
/>

## Features

- ⭐️ Support React Native Web, [read more](./web-support).
- ⭐️ Dynamic Sizing, [read more](./dynamic-sizing).
- ⭐️ Support FlashList, [read more](./components/bottomsheetflashlist).
- Modal presentation view, [Bottom Sheet Modal](./modal).
- Smooth gesture interactions & snapping animations.
- Seamless [keyboard handling](./keyboard-handling) for iOS & Android.
- Support [pull to refresh](./pull-to-refresh) for scrollables.
- Support `FlatList`, `SectionList`, `ScrollView` & `View` scrolling interactions, [read more](./scrollables).
- Support `React Navigation` Integration, [read more](./react-navigation-integration).
- Compatible with `Reanimated` v4 & `Gesture Handler` v3 (New Architecture only; see [Migration from v5](./migration-from-v5)).
- Accessibility support.
- Written in `TypeScript`.

## Installation

```bash
# npm
npm install @gorhom/bottom-sheet@^6

# pnpm
pnpm add @gorhom/bottom-sheet@^6

# bun
bun add @gorhom/bottom-sheet@^6

# yarn
yarn add @gorhom/bottom-sheet@^6
```

##### Prebuilt Tarball (GitHub Release)

```bash
# npm
npm install https://github.com/phuhk2908/react-native-bottom-sheet/releases/download/v6.0.0-alpha.2/gorhom-bottom-sheet-6.0.0-alpha.2.tgz

# pnpm
pnpm add https://github.com/phuhk2908/react-native-bottom-sheet/releases/download/v6.0.0-alpha.2/gorhom-bottom-sheet-6.0.0-alpha.2.tgz

# bun
bun add https://github.com/phuhk2908/react-native-bottom-sheet/releases/download/v6.0.0-alpha.2/gorhom-bottom-sheet-6.0.0-alpha.2.tgz

# yarn
yarn add https://github.com/phuhk2908/react-native-bottom-sheet/releases/download/v6.0.0-alpha.2/gorhom-bottom-sheet-6.0.0-alpha.2.tgz
```

#### Dependencies (Reanimated v4 + Worklets + RNGH v3 — New Architecture Only)

Requires React `>= 19`, React Native `0.82` – `0.89` (New Architecture), `react-native-reanimated >= 4.0.0`, `react-native-worklets >= 0.7.0`, and `react-native-gesture-handler >= 3.0.0`:

```bash
# npm
npm install react-native-reanimated react-native-worklets react-native-gesture-handler

# pnpm
pnpm add react-native-reanimated react-native-worklets react-native-gesture-handler

# bun
bun add react-native-reanimated react-native-worklets react-native-gesture-handler

# yarn
yarn add react-native-reanimated react-native-worklets react-native-gesture-handler
```

Using Expo?

```bash
npx expo install react-native-reanimated react-native-worklets react-native-gesture-handler
```

| React Native | `react-native-reanimated` | `react-native-worklets` | `react-native-gesture-handler` |
| :----------- | :------------------------ | :---------------------- | :----------------------------- |
| `0.82`       | `4.1.x` – `4.3.x`         | `0.7.x` – `0.8.x`       | `3.0.x`                        |
| `0.83`–`0.84`| `4.2.x` – `4.6.x`         | `0.7.x` – `0.12.x`      | `3.0.x` – `3.3.x`              |
| `0.85`–`0.86`| `4.3.x` – `4.7.x`         | `0.8.x` – `0.13.x`      | `3.0.x` – `3.5.x`              |
| `0.87`–`0.89`| `4.8.x`                   | `0.14.x`                | `3.4.x` – `3.5.x`              |

:::info
**React Native Gesture Handler v3** requires React Native `0.82+` with the New Architecture and uses the hook API (`usePanGesture`, `useTapGesture`, `useNativeGesture`). Please **make sure** to wrap your App with `GestureHandlerRootView`.

**React Native Reanimated v4** requires React Native's New Architecture, `react-native-worklets`, and `'react-native-worklets/plugin'` in `babel.config.js` — please follow their [installation instructions](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started/).

Apps on **React Native `<= 0.81`**, **Reanimated v3**, or **RNGH v2** should use **v5** ([`master` branch](https://github.com/phuhk2908/react-native-bottom-sheet/tree/master)). Upgrading from v5? Read the [Migration Guide](./migration-from-v5).
:::

## Sponsor & Support

To keep this library maintained and up-to-date please consider [sponsoring it on GitHub](https://github.com/sponsors/gorhom). Or if you are looking for a private support or help in customizing the experience, then reach out to me on Twitter [@gorhom](https://twitter.com/gorhom).

## Built With ❤️

- [react-native-reanimated](https://github.com/software-mansion/react-native-reanimated)
- [react-native-gesture-handler](https://github.com/software-mansion/react-native-gesture-handler)
- [react-native-builder-bob](https://github.com/callstack/react-native-builder-bob)
