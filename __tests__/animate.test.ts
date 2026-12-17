import { beforeEach, describe, expect, it, jest } from '@jest/globals';

function loadAnimate(platformOS: 'ios' | 'android' = 'ios') {
  jest.resetModules();

  const withSpring = jest.fn(() => 'spring-animation');
  const withTiming = jest.fn(() => 'timing-animation');
  const mockEasing = { out: jest.fn(() => 'eased'), exp: 'exp' };
  const ReduceMotion = {
    Never: 'never',
    System: 'system',
    Always: 'always',
  };

  jest.doMock('react-native', () => ({
    Platform: {
      OS: platformOS,
      select: (spec: Record<string, unknown>) =>
        spec[platformOS] ?? spec.default,
    },
  }));

  jest.doMock('react-native-reanimated', () => ({
    Easing: mockEasing,
    ReduceMotion,
    withSpring,
    withTiming,
  }));

  let animateModule: typeof import('../src/utilities/animate') | undefined;
  let constantsModule: typeof import('../src/constants') | undefined;

  jest.isolateModules(() => {
    animateModule = require('../src/utilities/animate');
    constantsModule = require('../src/constants');
  });

  if (!animateModule || !constantsModule) {
    throw new Error('Failed to load animate or constants module');
  }

  return {
    animate: animateModule.animate,
    ANIMATION_CONFIGS: constantsModule.ANIMATION_CONFIGS,
    ReduceMotion,
    withSpring,
    withTiming,
  };
}

describe('animate utility', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  it('uses default spring configs on iOS when configs are omitted', () => {
    const { animate, withSpring, withTiming } = loadAnimate('ios');
    const onComplete = jest.fn();

    const result = animate({ point: 120, onComplete });

    expect(result).toBe('spring-animation');
    expect(withTiming).not.toHaveBeenCalled();
    expect(withSpring).toHaveBeenCalledWith(
      120,
      {
        velocity: 0,
        damping: 500,
        stiffness: 1000,
        mass: 3,
        overshootClamping: true,
      },
      onComplete
    );
  });

  it('uses default timing configs on Android when configs are omitted', () => {
    const { animate, ANIMATION_CONFIGS, withSpring, withTiming } =
      loadAnimate('android');

    const result = animate({ point: 240 });

    expect(result).toBe('timing-animation');
    expect(withSpring).not.toHaveBeenCalled();
    expect(withTiming).toHaveBeenCalledWith(240, ANIMATION_CONFIGS, undefined);
  });

  it('uses withTiming when duration (without dampingRatio) or easing is provided', () => {
    const { animate, withSpring, withTiming } = loadAnimate('ios');

    animate({ point: 100, configs: { duration: 300 } });
    animate({
      point: 200,
      configs: { easing: jest.fn() as never },
    });

    expect(withSpring).not.toHaveBeenCalled();
    expect(withTiming).toHaveBeenCalledTimes(2);
    expect(withTiming).toHaveBeenNthCalledWith(
      1,
      100,
      { duration: 300 },
      undefined
    );
  });

  it('uses withSpring for duration-based spring configs with dampingRatio', () => {
    const { animate, withSpring, withTiming } = loadAnimate('ios');

    const result = animate({
      point: 150,
      velocity: 12,
      configs: { duration: 400, dampingRatio: 0.8 },
    });

    expect(result).toBe('spring-animation');
    expect(withTiming).not.toHaveBeenCalled();
    expect(withSpring).toHaveBeenCalledWith(
      150,
      {
        velocity: 12,
        duration: 400,
        dampingRatio: 0.8,
      },
      undefined
    );
  });

  it('uses withSpring for physics-based spring configs with energyThreshold', () => {
    const { animate, withSpring, withTiming } = loadAnimate('ios');
    const onComplete = jest.fn();

    animate({
      point: 50,
      velocity: -8,
      configs: {
        stiffness: 800,
        damping: 60,
        mass: 1,
        energyThreshold: 0.01,
      },
      onComplete,
    });

    expect(withTiming).not.toHaveBeenCalled();
    expect(withSpring).toHaveBeenCalledWith(
      50,
      {
        velocity: -8,
        stiffness: 800,
        damping: 60,
        mass: 1,
        energyThreshold: 0.01,
      },
      onComplete
    );
  });

  it('applies overrideReduceMotion without mutating caller configs or ANIMATION_CONFIGS', () => {
    const { animate, ANIMATION_CONFIGS, ReduceMotion, withSpring, withTiming } =
      loadAnimate('ios');

    const timingConfigs: { duration: number; reduceMotion?: unknown } = {
      duration: 200,
    };
    animate({
      point: 80,
      configs: timingConfigs,
      overrideReduceMotion: ReduceMotion.Never as never,
    });

    expect(timingConfigs.reduceMotion).toBeUndefined();
    expect(withTiming).toHaveBeenCalledWith(
      80,
      { duration: 200, reduceMotion: ReduceMotion.Never },
      undefined
    );

    const springConfigs: { damping: number; reduceMotion?: unknown } = {
      damping: 40,
    };
    animate({
      point: 90,
      configs: springConfigs,
      velocity: 5,
      overrideReduceMotion: ReduceMotion.Never as never,
    });

    expect(springConfigs.reduceMotion).toBeUndefined();
    expect(withSpring).toHaveBeenCalledWith(
      90,
      { velocity: 5, damping: 40, reduceMotion: ReduceMotion.Never },
      undefined
    );

    animate({
      point: 100,
      overrideReduceMotion: ReduceMotion.Never as never,
    });
    expect(ANIMATION_CONFIGS.reduceMotion).toBeUndefined();
  });
});
