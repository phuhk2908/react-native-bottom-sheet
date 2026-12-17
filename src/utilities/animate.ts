import {
  type AnimationCallback,
  type ReduceMotion,
  type WithSpringConfig,
  type WithTimingConfig,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { ANIMATION_CONFIGS, ANIMATION_METHOD } from '../constants';

interface AnimateParams {
  point: number;
  velocity?: number;
  configs?: WithSpringConfig | WithTimingConfig;
  overrideReduceMotion?: ReduceMotion;
  onComplete?: AnimationCallback;
}

export const animate = ({
  point,
  configs,
  velocity = 0,
  overrideReduceMotion,
  onComplete,
}: AnimateParams) => {
  'worklet';

  const baseConfigs = configs ?? ANIMATION_CONFIGS;

  // Users might have an accessibility setting to reduce motion turned on.
  // This prevents the animation from running when presenting the sheet, which results in
  // the bottom sheet not even appearing so we need to override it to ensure the animation runs.
  // configs.reduceMotion = ReduceMotion.Never;

  const resolvedConfigs = overrideReduceMotion
    ? { ...baseConfigs, reduceMotion: overrideReduceMotion }
    : baseConfigs;

  // detect animation type
  const type =
    'easing' in resolvedConfigs ||
    ('duration' in resolvedConfigs && !('dampingRatio' in resolvedConfigs))
      ? ANIMATION_METHOD.TIMING
      : ANIMATION_METHOD.SPRING;

  if (type === ANIMATION_METHOD.TIMING) {
    return withTiming(point, resolvedConfigs as WithTimingConfig, onComplete);
  }

  return withSpring(
    point,
    Object.assign({ velocity }, resolvedConfigs) as WithSpringConfig,
    onComplete
  );
};
