import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { Platform, View } from "react-native";

// import * as SplashScreen from "expo-splash-screen";
// SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  // Ensure any route can link back to `/`
  initialRouteName: "home",
};

const Layout = () => {
  const [fontsLoaded] = useFonts({
    DMBold: require("../assets/fonts/DMSans-Bold.ttf"),
    DMMedium: require("../assets/fonts/DMSans-Medium.ttf"),
    DMRegular: require("../assets/fonts/DMSans-Regular.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={{ 
      flex: 1,
      paddingBottom: Platform.OS === 'android' ? 25 : 0 // Only bottom padding for navigation bar
    }}>
      <Stack initialRouteName="home">
        <Stack.Screen name="home" />
      </Stack>
    </View>
  );
};

export default Layout;
