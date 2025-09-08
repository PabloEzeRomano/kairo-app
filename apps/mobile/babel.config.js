module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // si tenías 'expo-router/babel', QUITALO si no usás Expo Router
      'react-native-reanimated/plugin', // SIEMPRE AL FINAL
    ],
  };
};
