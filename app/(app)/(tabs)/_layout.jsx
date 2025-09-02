import { Tabs, useRouter } from "expo-router";
import theme from "./../../../constants/theme";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarLabelStyle: styles.tabLabel,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: "#888888",
        headerShown: false,
        tabBarStyle: {
          height: 66,
        },
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashborad",
          tabBarLabel: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" color={color} size={styles.size} />
          ),
        }}
      />
      <Tabs.Screen
        name="irrigation"
        options={{
          title: "Irrigation",
          tabBarLabel: "Irrigation",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="water" color={color} size={styles.size} />
          ),
        }}
      />
      <Tabs.Screen
        name="surveillance"
        options={{
          title: "Surveillance",
          tabBarLabel: "Watch",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="camera" color={color} size={styles.size} />
          ),
        }}
      />
      <Tabs.Screen
        name="employees"
        options={{
          title: "Employees",
          tabBarLabel: "Workers",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people" color={color} size={styles.size} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarLabel: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" color={color} size={styles.size} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabLabel: {
    fontSize: 12,
  },
  size: 24,
});
