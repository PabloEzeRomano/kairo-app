// import { ExpoConfig, ConfigContext } from 'expo/config';

// export default ({ config }: ConfigContext): ExpoConfig => ({
//   ...config,
//   name: 'Kairo',
//   slug: 'kairo',
//   scheme: 'kairo',
//   version: '1.0.0',
//   orientation: 'portrait',
//   userInterfaceStyle: 'light',
//   entryPoint: './index.js',
//   splash: {
//     resizeMode: 'contain',
//     backgroundColor: '#ffffff',
//   },
//   ios: {
//     supportsTablet: true,
//     bundleIdentifier: 'com.kairo.mobile',
//   },
//   android: {
//     package: 'com.kairo.mobile',
//     permissions: ['android.permission.DETECT_SCREEN_CAPTURE'],
//   },
//   jsEngine: 'hermes',
//   extra: {
//     EXPO_PUBLIC_API_URL:
//       process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000',
//   },
//   plugins: ['expo-router'],
// });
import { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Kairo',
  slug: 'kairo',
  scheme: 'kairo',
  version: '1.0.0',
  orientation: 'portrait',
  userInterfaceStyle: 'light',
  splash: {
    resizeMode: 'contain',
    backgroundColor: '#ffffff',
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.kairo.mobile',
  },
  android: {
    package: 'com.kairo.mobile',
    permissions: ['android.permission.DETECT_SCREEN_CAPTURE'],
  },
  jsEngine: 'hermes',
  extra: {
    EXPO_PUBLIC_API_URL:
      process.env.EXPO_PUBLIC_API_URL,
  },
  plugins: ['expo-secure-store'],
});
