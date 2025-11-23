import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.InterestCalculator.app',
  appName: 'Interest Calculator',
  webDir: 'dist',
  server: {
    url: 'https://21a1a73a-240b-4296-a65c-6555725b0e92.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#1a1625',
      showSpinner: false
    }
  }
};

export default config;