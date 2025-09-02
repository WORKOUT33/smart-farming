import { useEffect } from "react";
import { Slot, SplashScreen } from "expo-router";
import AppProvider from "../context/AppContext";
import { useFonts } from "expo-font";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StyleSheet } from "react-native";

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
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <AppProvider>
          <SafeAreaView style={styles.safeArea}>
            <Slot />
          </SafeAreaView>
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // Global font family override - this ensures all text uses Outfit by default
    fontFamily: "outf-r",
  },
  safeArea: {
    flex: 1,
    // Additional font family override for SafeAreaView
    fontFamily: "outf-r",
  },
});

export default RootLayout;
