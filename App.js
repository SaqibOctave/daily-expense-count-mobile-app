import 'react-native-gesture-handler';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import { BudgetProvider } from './src/context/BudgetContext';
import { ThemeProvider } from './src/context/ThemeContext';
import {
  setupNotificationHandler,
  setupAndroidChannel,
  requestPermissions,
  scheduleDailyReminder,
} from './src/utils/notifications';

// Must be called before the first render so foreground notifications show correctly
setupNotificationHandler();

export default function App() {
  useEffect(() => {
    (async () => {
      await setupAndroidChannel();
      const granted = await requestPermissions();
      if (granted) {
        // Daily reminder at 9 PM every day
        await scheduleDailyReminder(21, 0);
      }
    })();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <BudgetProvider>
          <AppNavigator />
        </BudgetProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
