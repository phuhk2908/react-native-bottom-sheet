# Project Rules (`@gorhom/bottom-sheet` v6 — Reanimated 4 + Worklets + RNGH v3)

## 1. Reanimated 4.x & `react-native-worklets` (Pure v6)
- `v6` targets Reanimated 4.x (`>=4.0.0`) and `react-native-worklets` (`>=0.7.0`) exclusively (no Reanimated 3 fallback). Re-export `scheduleOnRN` and `scheduleOnUI` directly from `react-native-worklets` in `src/utilities/worklets.ts`.
- Never reintroduce `restDisplacementThreshold`, `restSpeedThreshold`, `Animated.addWhitelistedUIProps`, or `Animated.addWhitelistedNativeProps`. Use `energyThreshold` in `SpringConfig`.
- Keep `animate()` in `src/utilities/animate.ts` non-mutating and distinguish duration-based springs (`'duration' in resolvedConfigs && !('dampingRatio' in resolvedConfigs)`) from timing configs.
- Call `Animated.createAnimatedComponent(Component)` without explicit generic arguments (cast only when RN component class signatures require it, e.g. `VirtualizedList` in `BottomSheetVirtualizedList.tsx`).
- Keep `babel.config.js` using `'react-native-worklets/plugin'` directly.

## 2. RNGH v3 Hook API (No Legacy v2 Gesture Builders)
- Use RNGH v3 hook API (`usePanGesture`, `useTapGesture`, `useNativeGesture`) instead of legacy v2 builders (`Gesture.Pan()`, `Gesture.Tap()`, `Gesture.Native()`) — v2 builders and v3 hooks cannot be mixed.
- Handle v3 event shapes cleanly: `onActivate`/`onUpdate` receive `PanGestureActiveEvent`, while `onDeactivate`/`onFinalize` receive `PanGestureDeactivateEvent`/`PanGestureFinalizeEvent` (`event.canceled` replaces legacy `state` / `didSucceed`).
- Derive `simultaneousHandlers` and `waitFor` types from `PanGestureConfig['simultaneousWith' | 'requireToFail']` and use `NativeGesture` (not removed `SimultaneousGesture`) for scrollable/refresh-control gesture props.

## 3. React 19.3, RN 0.89+, & Fabric Compatibility
- Keep `"moduleResolution": "bundler"` in `tsconfig.json` so `react-native` package `exports` resolve properly.
- Use `ComponentRef<typeof View | typeof RNTextInput>` and `RefObject<T | null>` (never `React.MutableRefObject`); avoid `NodeHandle` and `DefaultSectionT` imports removed from `'react-native'` in RN 0.89.
- Type input focus/blur callbacks from `BottomSheetTextInputProps['onFocus' | 'onBlur']` and `Dimensions.addEventListener('change', ({ window }: { window: ScaledSize }) => ...)`.
- Avoid mutating `SharedValue` during render; perform updates in `useEffect`, clean up `Dimensions` subscriptions and `cancelAnimation(...)` on unmount, and keep `collapsable={false}` on `BottomSheetHostingContainer`.

## 4. Mock & Testing Conventions
- Keep `mock.js` and `__tests__/mock.test.ts` synced with `src/index.ts` and `src/constants.ts` (declare components before referencing them in `mock.js` to avoid TDZ errors).
- Keep Jest tests in top-level `__tests__/**/*.test.ts` (outside `src/`) so `bob build` does not ship test files in `lib/`.
- Import `{ beforeEach, describe, expect, it, jest } from '@jest/globals'` in test files and avoid non-null assertions (`!`) so Biome passes with zero warnings.
- Keep `jest.config.js` isolated (`babelrc: false, configFile: false`) from root `babel.config.js`.

## 5. Package Managers, Yarn v1 Lockfile & Release Workflow
- `yarn.lock` MUST stay in Yarn Classic v1 format (`# yarn lockfile v1`) for GitHub Actions `yarn install --frozen-lockfile`. Never commit `.yarn/` or `.yarnrc.yml`.
- When `yarn` on `$PATH` is Yarn Berry (v2/3/4), run `npx --yes yarn@1.22.22 install` for lockfile updates and prepend Yarn 1.22.22 to `PATH` when committing so `husky` v4 runs cleanly without `--no-verify`.
- Declare all test/build tool packages explicitly in `package.json` `devDependencies` (for `pnpm`) and route scripts through `scripts/pm.js` and `scripts/clean-lib.js`.
- Pass `--repo phuhk2908/react-native-bottom-sheet` to `gh` commands on this fork. Never tell consumers to install from a raw GitHub branch URL (`lib/` is gitignored) — publish `v*` tags (`v6.0.0-alpha.x`) via `.github/workflows/release-tarball.yml` to ship installable `.tgz` releases.
