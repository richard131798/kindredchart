import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kindredchart.app',
  appName: 'Kindred Chart',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  ios: {
    contentInset: 'automatic',
    backgroundColor: '#0B0E14',
  },
  plugins: {
    SplashScreen: {
      backgroundColor: '#0B0E14',
      launchAutoHide: true,
    },
  },
};

export default config;
