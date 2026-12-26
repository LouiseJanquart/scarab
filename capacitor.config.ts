import type { CapacitorConfig } from '@capacitor/cli'

// App des stores : Mundus Minor (iOS et Android).
// appId = identifiant définitif sur l'App Store et Google Play (ne plus le changer
// après la première publication).
const config: CapacitorConfig = {
  appId: 'app.mundusminor',
  appName: 'Mundus Minor',
  webDir: '.output/public',
  backgroundColor: '#08080a',
  ios: {
    contentInset: 'never',
    backgroundColor: '#08080a',
  },
  android: {
    backgroundColor: '#08080a',
  },
  plugins: {
    // Barres système : texte clair sur fond sombre, app bord à bord ;
    // les encoches passent par env(safe-area-inset-*) dans le CSS.
    SystemBars: {
      insetsHandling: 'native',
      initialViewportFitValueHint: 'cover',
      style: 'DARK',
    },
    SplashScreen: {
      launchAutoHide: false,
      backgroundColor: '#08080a',
      showSpinner: false,
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_booster',
      iconColor: '#3CF98A',
    },
  },
}

export default config
