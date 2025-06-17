import { useEffect } from "react";
import { Slot, SplashScreen } from "expo-router";
import AppProvider from "../context/AppContext";
import { useFonts } from "expo-font";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const RootLayout = () => {
  const [fontsLoaded] = useFonts({
    "outf-b": require("./../assets/fonts/Outfit-Bold.ttf"),
    "outf-m": require("./../assets/fonts/Outfit-Medium.ttf"),
    "outf-eb": require("./../assets/fonts/Outfit-ExtraBold.ttf"),
    "outf-r": require("./../assets/fonts/Outfit-Regular.ttf"),
    "outf-sb": require("./../assets/fonts/Outfit-SemiBold.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView>
      <SafeAreaProvider>
        <AppProvider>
          <SafeAreaView style={{ flex: 1 }}>
            <Slot />
          </SafeAreaView>
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default RootLayout;
