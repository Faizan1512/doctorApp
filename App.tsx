import React from "react";
import { StatusBar, useColorScheme } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import RootNavigator from "./src/navigation/navigator";
import { PersistGate } from 'redux-persist/integration/react';
// Navigation 
import { Provider } from 'react-redux';
import store, { persistor } from "./src/services/store/store";
import GlobalState from "./src/hooks/globalContext";
import Toast from 'react-native-toast-message';
import { toastConfig } from "./src/components/Toast";
export default function App() {
  const isDarkMode = useColorScheme() === "dark";
  const queryClient = new QueryClient();
  return (
    <PersistGate loading={null} persistor={persistor}>
      <Provider store={store}>
        <SafeAreaProvider>
          <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
          <RootNavigator />
          <Toast config={toastConfig} />
        </SafeAreaProvider>
      </Provider>
    </PersistGate>


  );
}
