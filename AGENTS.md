# Project Rules (`@gorhom/bottom-sheet` — Reanimated 3 & 4 Fork)

## 1. Reanimated 3.16+ & 4.x Dual Compatibility
- Use `scheduleOnRN` and `scheduleOnUI` from `src/utilities/worklets.ts` instead of importing `runOnJS` or `runOnUI` directly from `react-native-reanimated`. Never add a direct top-level import of `react-native-worklets` in `src/` (it is an optional peer dependency for Reanimated 3 consumers).
- In `src/utilities/worklets.ts`, always guard optional fallback calls (`if (fallbackRunOnJS)`) rather than chaining `fn?.()(...)`.
- Never reintroduce `restDisplacementThreshold` or `restSpeedThreshold` into `src/constants.ts`, `src/utilities/getKeyboardAnimationConfigs.ts`, or `example/` (only keep `@deprecated` optional fields in `SpringConfig` in `src/types.d.ts` and support `energyThreshold`).
- Keep `animate()` in `src/utilities/animate.ts` non-mutating and distinguish duration-based springs (`'duration' in resolvedConfigs && !('dampingRatio' in resolvedConfigs)`) from timing configs.
- Keep optional chaining (`?.`) on `Animated.addWhitelistedUIProps` and `Animated.addWhitelistedNativeProps`.
- Call `Animated.createAnimatedComponent(Component)` without explicit generic arguments so TypeScript infers the right overload on both Reanimated 3 and 4.
- Keep `babel.config.js` resolving `react-native-worklets/plugin` first and falling back to `react-native-reanimated/plugin`.

## 2. React 19, RN 0.83, Fabric & RNGH Compatibility
- Use `RefObject<T | null>` for ref parameters and avoid `React.MutableRefObject`.
- Type input focus/blur callbacks from `BottomSheetTextInputProps['onFocus' | 'onBlur']` instead of legacy `NativeSyntheticEvent<TextInputFocusEventData>`.
- Avoid mutating `SharedValue` during render; perform updates in `useEffect` and clean up `Dimensions.addEventListener` subscriptions and `cancelAnimation(...)` on unmount.
- Use public `PanGesture` types from `react-native-gesture-handler` instead of deep internal imports, and keep `collapsable={false}` on `BottomSheetHostingContainer`.

## 3. Mock & Testing Conventions
- Whenever exports, hooks, enums, or constants change in `src/index.ts` or `src/constants.ts`, update `mock.js` and `__tests__/mock.test.ts` to match (declare components before referencing them in `mock.js` to avoid TDZ errors).
- Keep Jest tests in top-level `__tests__/**/*.test.ts` (outside `src/`) so `bob build` does not compile or ship test files in `lib/`.
- Import `{ beforeEach, describe, expect, it, jest } from '@jest/globals'` in test files and avoid non-null assertions (`!`) so Biome (`noUndeclaredVariables`, `noNonNullAssertion`) passes with zero warnings.
- Keep `jest.config.js` isolated (`babelrc: false, configFile: false`) from root `babel.config.js` so tests can mock `react-native-worklets` as missing.

## 4. Package Managers, Yarn v1 Lockfile & Husky
- `yarn.lock` MUST stay in Yarn Classic v1 format (`# yarn lockfile v1`) for GitHub Actions `yarn install --frozen-lockfile`. Never commit `.yarn/` or `.yarnrc.yml`.
- If `yarn` on `$PATH` is Yarn Berry (v2/3/4), run `npx --yes yarn@1.22.22 install` for lockfile updates and prepend Yarn 1.22.22 to `PATH` when committing so `husky` v4 (`lint-staged` + `commitlint`) runs cleanly without `--no-verify`.
- Declare all test/build tool packages explicitly in `package.json` `devDependencies` (for strict `pnpm` resolution) and route cross-platform scripts through `scripts/pm.js` and `scripts/clean-lib.js`.

## 5. GitHub Fork, CI & Release Tarball Workflow
- This repository (`phuhk2908/react-native-bottom-sheet`) is a fork of `gorhom/react-native-bottom-sheet`. When using `gh pr create` or `gh` commands, explicitly pass `--repo phuhk2908/react-native-bottom-sheet` unless intentionally targeting upstream.
- Before pushing, ensure all checks pass: `npm run lint`, `npm run typescript`, `npm test`, `npm run build`, and `yarn@1.22.22 install --frozen-lockfile`.
- Never tell consumers to install from a raw GitHub branch URL (`lib/` is gitignored). To ship an installable build, tag `v*` (e.g. `git tag v5.2.15-reanimated4 && git push origin v5.2.15-reanimated4`) so `.github/workflows/release-tarball.yml` builds and attaches `gorhom-bottom-sheet-<version>.tgz` to a GitHub Release.
