import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import theme from "../../../constants/theme";

const EmployeeDashboard = () => {
  const router = useRouter();

  const navigationCards = [
    {
      title: "Employee Management",
      description: "Add, edit, delete, and manage employees",
      icon: "people",
      route: "/employees/management",
      color: theme.primary,
    },
    {
      title: "Card ID Management",
      description: "Assign, manage, and validate RFID card IDs",
      icon: "card",
      route: "/employees/card-management",
      color: theme.secondary,
    },

    {
      title: "Configuration",
      description: "Manage tasks, locations, roles, and shifts",
      icon: "settings",
      route: "/employees/configuration",
      color: theme.warning,
    },
    {
      title: "Analytics Dashboard",
      description: "Performance tracking and system insights",
      icon: "analytics",
      route: "/employees/analytics",
      color: theme.success,
    },
  ];

  const handleCardPress = (route) => {
    router.push(route);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={theme.primary} barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color={theme.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Employee Dashboard</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          Manage your workforce efficiently
        </Text>
      </View>

      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeTitle}>Welcome to Employee Management</Text>
        <Text style={styles.welcomeText}>
          Centralized control for all employee-related operations. Choose a
          section below to get started.
        </Text>
      </View>

      {/* Navigation Cards */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.cardsContainer}>
          {navigationCards.map((card, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.card, { borderLeftColor: card.color }]}
              onPress={() => handleCardPress(card.route)}
              activeOpacity={0.8}
            >
              <View style={styles.cardHeader}>
                <View
                  style={[
                    styles.iconContainer,
                    { backgroundColor: `${card.color}20` },
                  ]}
                >
                  <Ionicons name={card.icon} size={28} color={card.color} />
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={theme.textSecondary}
                />
              </View>

              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={styles.cardDescription}>{card.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  header: {
    backgroundColor: theme.primary,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  backButton: {
    padding: 8,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: theme.white,
  },
  headerSubtitle: {
    fontSize: 16,
    color: `${theme.white}CC`,
  },
  welcomeSection: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: theme.cardBackground,
    marginHorizontal: 20,
    marginTop: -20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: theme.textPrimary,
    marginBottom: 8,
    textAlign: "center",
  },
  welcomeText: {
    fontSize: 14,
    color: theme.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  cardsContainer: {
    paddingVertical: 20,
    gap: 16,
  },
  card: {
    backgroundColor: theme.cardBackground,
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.textPrimary,
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: theme.textSecondary,
    lineHeight: 20,
  },
});

export default EmployeeDashboard;
