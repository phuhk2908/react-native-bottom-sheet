let workletsPlugin = 'react-native-reanimated/plugin';
try {
  workletsPlugin = require.resolve('react-native-worklets/plugin');
} catch {
  // Fallback to Reanimated 3 plugin when `react-native-worklets` is not installed.
}

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [workletsPlugin],
};
