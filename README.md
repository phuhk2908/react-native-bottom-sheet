# React Native Bottom Sheet

[![Reanimated v4 & RNGH v3 version](https://img.shields.io/github/package-json/v/gorhom/react-native-bottom-sheet/v6?label=v6%20Reanimated%20v4&style=flat-square)](https://www.npmjs.com/package/@gorhom/bottom-sheet) [![Reanimated v3 & v4 version](https://img.shields.io/github/package-json/v/gorhom/react-native-bottom-sheet/master?label=v5%20Reanimated%20v3%20%26%20v4&style=flat-square)](https://www.npmjs.com/package/@gorhom/bottom-sheet) [![Reanimated v2 version](https://img.shields.io/github/package-json/v/gorhom/react-native-bottom-sheet/v4?label=Reanimated%20v2&style=flat-square)](https://www.npmjs.com/package/@gorhom/bottom-sheet) [![Reanimated v1 version](https://img.shields.io/github/package-json/v/gorhom/react-native-bottom-sheet/v2?label=Reanimated%20v1&style=flat-square)](https://www.npmjs.com/package/@gorhom/bottom-sheet)<br>
[![license](https://img.shields.io/npm/l/@gorhom/bottom-sheet?style=flat-square)](https://www.npmjs.com/package/@gorhom/bottom-sheet) [![npm](https://img.shields.io/badge/types-included-blue?style=flat-square)](https://www.npmjs.com/package/@gorhom/bottom-sheet) [![runs with expo](https://img.shields.io/badge/Runs%20with%20Expo-4630EB.svg?style=flat-square&logo=EXPO&labelColor=f3f3f3&logoColor=000)](https://expo.io/) <br> ![NPM Downloads](https://img.shields.io/npm/dw/%40gorhom%2Fbottom-sheet?style=flat-square)


A performant interactive bottom sheet with fully configurable options 🚀

![React Native Bottom Sheet](./preview.gif)

---

## Features
- ⭐️ Support React Native Web, [read more](https://gorhom.dev/react-native-bottom-sheet/web-support).
- ⭐️ Dynamic Sizing, [read more](https://gorhom.dev/react-native-bottom-sheet/dynamic-sizing).
- ⭐️ Support FlashList, [read more](https://gorhom.dev/react-native-bottom-sheet/components/bottomsheetflashlist).
- Modal presentation view, [Bottom Sheet Modal](https://gorhom.dev/react-native-bottom-sheet/modal).
- Smooth gesture interactions & snapping animations.
- Seamless [keyboard handling](https://gorhom.dev/react-native-bottom-sheet/keyboard-handling) for iOS & Android.
- Support [pull to refresh](https://gorhom.dev/react-native-bottom-sheet/pull-to-refresh) for scrollables.
- Support `FlatList`, `SectionList`, `ScrollView` & `View` scrolling interactions, [read more](https://gorhom.dev/react-native-bottom-sheet/scrollables).
- Support `React Navigation` Integration, [read more](https://gorhom.dev/react-native-bottom-sheet/react-navigation-integration).
- Compatible with `Reanimated` v4 & `Gesture Handler` v3 (New Architecture only; see [v6 Migration Guide](./MIGRATION_V6.md)).
- Compatible with `Expo`.
- Accessibility support.
- Written in `TypeScript`.
- [Read more](https://gorhom.dev/react-native-bottom-sheet).

## Getting Started

Check out [the documentation website](https://gorhom.dev/react-native-bottom-sheet).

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

### Install from GitHub Release (Prebuilt Tarball)

Do not install directly from a GitHub branch URL (`github:owner/repo#branch`), because `lib/` is gitignored and TypeScript types (`lib/typescript/index.d.ts`) as well as CommonJS/ESM entrypoints (`lib/commonjs`, `lib/module`) are built at release time.

Instead, install the prebuilt `.tgz` asset attached to a [GitHub Release](https://github.com/phuhk2908/react-native-bottom-sheet/releases):

```bash
# npm
npm install https://github.com/phuhk2908/react-native-bottom-sheet/releases/download/v6.0.0-alpha.1/gorhom-bottom-sheet-6.0.0-alpha.1.tgz

# pnpm
pnpm add https://github.com/phuhk2908/react-native-bottom-sheet/releases/download/v6.0.0-alpha.1/gorhom-bottom-sheet-6.0.0-alpha.1.tgz

# bun
bun add https://github.com/phuhk2908/react-native-bottom-sheet/releases/download/v6.0.0-alpha.1/gorhom-bottom-sheet-6.0.0-alpha.1.tgz

# yarn
yarn add https://github.com/phuhk2908/react-native-bottom-sheet/releases/download/v6.0.0-alpha.1/gorhom-bottom-sheet-6.0.0-alpha.1.tgz
```

### Dependencies (Reanimated v4 + Worklets + RNGH v3 — New Architecture Only)

Requires React `>= 19`, React Native `>= 0.82` (New Architecture), `react-native-reanimated >= 4.0.0`, `react-native-worklets >= 0.7.0`, and `react-native-gesture-handler >= 3.0.0`:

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

Make sure `'react-native-worklets/plugin'` is configured in your `babel.config.js` and `GestureHandlerRootView` wraps your app. If your app uses Reanimated v3 or RNGH v2, use the [`master` (v5.x)](https://github.com/phuhk2908/react-native-bottom-sheet/tree/master) branch instead.

## Development

Repo scripts (`bootstrap`, `build`, `lint`, `test`, `typescript`, `example`) support `npm`, `pnpm`, `bun`, and `yarn`:

```bash
# Install root and example dependencies
npm run bootstrap # or: pnpm run bootstrap / bun run bootstrap / yarn bootstrap

# Lint, typecheck, test, and build library
npm run lint && npm run typescript && npm test && npm run build
```

### Releasing a Prebuilt Tarball

Pushing any `v*` tag triggers [`.github/workflows/release-tarball.yml`](./.github/workflows/release-tarball.yml), which validates (`lint`, `typescript`, `test`, `build`), runs `npm pack`, verifies tarball contents, and publishes a GitHub Release with `gorhom-bottom-sheet-<version>.tgz` attached:

```bash
git tag v6.0.0-alpha.1
git push origin v6.0.0-alpha.1
```

## Versioning

This library keeps separate branches for major ecosystem generations:

- **`v6`** | [branch](https://github.com/phuhk2908/react-native-bottom-sheet/tree/v6) | [migration](./MIGRATION_V6.md) : `Reanimated v4` + `react-native-worklets` + `Gesture Handler v3` (New Architecture only).

- **`v5`** | [branch](https://github.com/phuhk2908/react-native-bottom-sheet/tree/master) | [changelog](https://github.com/gorhom/react-native-bottom-sheet/blob/master/CHANGELOG.md) : `Reanimated v3 & v4` + `Gesture Handler v2`.

- `v4` (not maintained) | [branch](https://github.com/gorhom/react-native-bottom-sheet/tree/v4) | [changelog](https://github.com/gorhom/react-native-bottom-sheet/blob/v4/CHANGELOG.md) : written with `Reanimated v2`.

- `v2` (not maintained) | [branch](https://github.com/gorhom/react-native-bottom-sheet/tree/v2) | [changelog](https://github.com/gorhom/react-native-bottom-sheet/blob/v2/CHANGELOG.md) : written with `Reanimated v1` & compatible with `Reanimated v2`.

> I highly recommend to use `v5` which provides more stability with all latest features.

## Author

- [Mo Gorhom](https://gorhom.dev/)

## Sponsor & Support

To keep this library maintained and up-to-date please consider [sponsoring it on GitHub](https://github.com/sponsors/gorhom). Or if you are looking for a private support or help in customizing the experience, then reach out to me on Twitter [@gorhom](https://twitter.com/gorhom).

## License

[MIT](./LICENSE)

---

<p align="center">
  <a href="https://gorhom.dev/#gh-light-mode-only" target="_blank">
    <img height="18" alt="Mo Gorhom" src="./mogorhom-light.png">
  </a>
  <a href="https://gorhom.dev/#gh-dark-mode-only" target="_blank">
    <img height="18" alt="Mo Gorhom" src="./mogorhom-dark.png">
  </a>
</p>
