import { SplashScreen, Tabs } from "expo-router";
import theme from './../../../constants/theme';
import { StyleSheet } from "react-native";
import AppProvider from "../../../context/AppContext";
import { Ionicons } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import { useEffect } from "react";

export default function RootLayout(){
    const [fontsLoaded] = useFonts({
        "Outfit-Bold": require("./../../../assets/fonts/Outfit-Bold.ttf"),
        "Outfit-Medium": require("../../../assets/fonts/Outfit-Medium.ttf"),
        "Outfit-ExtraBold": require("../../../assets/fonts/Outfit-ExtraBold.ttf"),
        "Outfit-Regular": require("../../../assets/fonts/Outfit-Regular.ttf"),
        "Outfit-SemiBold": require("../../../assets/fonts/Outfit-SemiBold.ttf"),
    });

    // Keep splash screen visible until fonts are loaded
    useEffect(() => {
        if (fontsLoaded) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);

    // Don't render the app until fonts are loaded
    if (!fontsLoaded) {
        return null;
    }

    return (
        <AppProvider>
            <Tabs screenOptions={{
                tabBarLabelStyle: styles.tabLabel,
                tabBarStyle:{
                    height: 60,
                    paddingBottom: 0,
                },
                tabBarActiveTintColor: theme.primary,
                tabBarInactiveTintColor: "#888888"
            }}>
                <Tabs.Screen 
                    name="index"
                    options={{
                        title: "Dashborad",
                        tabBarLabel: "Home",
                        tabBarIcon: ({color, size})=> <Ionicons name="home" color={color} size={styles.size}/>
                    }}
                />
                <Tabs.Screen 
                    name="irrigation"
                    options={{
                        title: "Irrigation",
                        tabBarLabel: "Irrigation",
                        tabBarIcon: ({color,size})=> <Ionicons name="water" color={color} size={styles.size}/>
                    }}
                />
                <Tabs.Screen 
                    name="surveillance"
                    options={{
                        title: "Surveillance",
                        tabBarLabel: "Watch",
                        tabBarIcon: ({color,size})=> <Ionicons name="camera" color={color} size={styles.size}/>
                    }}
                />
                <Tabs.Screen 
                    name="employees"
                    options={{
                        title: "Employees",
                        tabBarLabel: "Workers",
                        tabBarIcon: ({color,size})=> <Ionicons name="people" color={color} size={styles.size}/>
                    }}
                />
                <Tabs.Screen 
                    name="profile"
                    options={{
                        title: "Profile",
                        tabBarLabel: "Profile",
                        tabBarIcon: ({color,size})=> <Ionicons name="person" color={color} size={styles.size}/>
                    }}
                />
            </Tabs>
        </AppProvider>
    )
}

const styles = StyleSheet.create({
    tabLabel:{
        fontSize: 12
    },
    size: 24
})