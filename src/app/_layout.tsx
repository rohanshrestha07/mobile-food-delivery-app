import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { useEffect, useState } from "react";
import "./globals.css";

const ONBOARDING_COMPLETE_KEY = "food_delivery.onboarding.complete";
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, error] = useFonts({
    "Quicksand-Bold": require("../../assets/fonts/Quicksand-Bold.ttf"),
    "Quicksand-SemiBold": require("../../assets/fonts/Quicksand-SemiBold.ttf"),
    "Quicksand-Medium": require("../../assets/fonts/Quicksand-Medium.ttf"),
    "Quicksand-Light": require("../../assets/fonts/Quicksand-Light.ttf"),
    "Quicksand-Regular": require("../../assets/fonts/Quicksand-Regular.ttf"),
  });
  const [onboardingComplete, setOnboardingComplete] = useState<boolean | null>(
    null,
  );

  useEffect(() => {
    AsyncStorage.getItem(ONBOARDING_COMPLETE_KEY)
      .then((value) => setOnboardingComplete(value === "true"))
      .catch(() => setOnboardingComplete(false));
  }, []);

  useEffect(() => {
    if (error) throw error;
    if (fontsLoaded && onboardingComplete !== null) SplashScreen.hideAsync();
  }, [fontsLoaded, error, onboardingComplete]);

  if (!fontsLoaded || onboardingComplete === null) return null;

  return (
    <Stack
      initialRouteName={onboardingComplete ? "(tabs)" : "onboarding"}
      screenOptions={{ headerShown: false }}
    />
  );
}
