import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  RefreshControl,
  Dimensions,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import theme from "../../../constants/theme";
import { getEmployees } from "../../../context/EmployeeService";

const { width } = Dimensions.get("window");

const AnalyticsScreen = () => {
  const router = useRouter();
  const [employees, setEmployees] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [selectedMetric, setSelectedMetric] = useState("attendance");

  const loadData = async () => {
    setRefreshing(true);
    try {
      const data = await getEmployees();
      setEmployees(data);
      console.log("Loaded employees for analytics:", data.length);
    } catch (error) {
      console.error("Error loading analytics data:", error);
    } finally {
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  // Calculate analytics data
  const calculateAnalytics = () => {
    const totalEmployees = employees.length;
    const employeesWithCards = employees.filter(
      (emp) => emp.cardId && emp.cardId.trim() !== ""
    ).length;
    const employeesWithTasks = employees.filter(
      (emp) => emp.task && emp.task.trim() !== ""
    ).length;
    const employeesWithLocations = employees.filter(
      (emp) => emp.location && emp.location.trim() !== ""
    ).length;
    const employeesWithRoles = employees.filter(
      (emp) => emp.role && emp.role.trim() !== ""
    ).length;
    const employeesWithShifts = employees.filter(
      (emp) => emp.shift && emp.shift.trim() !== ""
    ).length;

    // Calculate completion percentages
    const cardCompletion =
      totalEmployees > 0 ? (employeesWithCards / totalEmployees) * 100 : 0;
    const taskCompletion =
      totalEmployees > 0 ? (employeesWithTasks / totalEmployees) * 100 : 0;
    const locationCompletion =
      totalEmployees > 0 ? (employeesWithLocations / totalEmployees) * 100 : 0;
    const roleCompletion =
      totalEmployees > 0 ? (employeesWithRoles / totalEmployees) * 100 : 0;
    const shiftCompletion =
      totalEmployees > 0 ? (employeesWithShifts / totalEmployees) * 100 : 0;

    return {
      totalEmployees,
      employeesWithCards,
      employeesWithTasks,
      employeesWithLocations,
      employeesWithRoles,
      employeesWithShifts,
      cardCompletion,
      taskCompletion,
      locationCompletion,
      roleCompletion,
      shiftCompletion,
    };
  };

  const analytics = calculateAnalytics();

  const renderMetricCard = (
    title,
    value,
    subtitle,
    icon,
    color,
    percentage = null
  ) => (
    <View style={[styles.metricCard, { borderLeftColor: color }]}>
      <View style={styles.metricHeader}>
        <View style={[styles.metricIcon, { backgroundColor: `${color}20` }]}>
          <Ionicons name={icon} size={24} color={color} />
        </View>
        <Text style={styles.metricTitle}>{title}</Text>
      </View>

      <View style={styles.metricContent}>
        <Text style={styles.metricValue}>{value}</Text>
        {percentage !== null && (
          <Text style={styles.metricPercentage}>{percentage.toFixed(1)}%</Text>
        )}
        <Text style={styles.metricSubtitle}>{subtitle}</Text>
      </View>
    </View>
  );

  const renderProgressBar = (percentage, color) => (
    <View style={styles.progressBarContainer}>
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${Math.min(percentage, 100)}%`,
              backgroundColor: color,
            },
          ]}
        />
      </View>
      <Text style={styles.progressText}>{percentage.toFixed(1)}%</Text>
    </View>
  );

  const renderCompletionSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>System Completion Status</Text>
      <View style={styles.completionGrid}>
        <View style={styles.completionItem}>
          <Text style={styles.completionLabel}>Card IDs</Text>
          {renderProgressBar(analytics.cardCompletion, theme.primary)}
        </View>

        <View style={styles.completionItem}>
          <Text style={styles.completionLabel}>Tasks</Text>
          {renderProgressBar(analytics.taskCompletion, theme.info)}
        </View>

        <View style={styles.completionItem}>
          <Text style={styles.completionLabel}>Locations</Text>
          {renderProgressBar(analytics.locationCompletion, theme.warning)}
        </View>

        <View style={styles.completionItem}>
          <Text style={styles.completionLabel}>Roles</Text>
          {renderProgressBar(analytics.roleCompletion, theme.secondary)}
        </View>

        <View style={styles.completionItem}>
          <Text style={styles.completionLabel}>Shifts</Text>
          {renderProgressBar(analytics.shiftCompletion, theme.accent)}
        </View>
      </View>
    </View>
  );

  const renderQuickActions = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.actionGrid}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => router.push("/employees/card-management")}
        >
          <Ionicons name="card" size={24} color={theme.primary} />
          <Text style={styles.actionText}>Manage Cards</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => router.push("/employees/management")}
        >
          <Ionicons name="clipboard" size={24} color={theme.info} />
          <Text style={styles.actionText}>Assign Tasks</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => router.push("/employees/configuration")}
        >
          <Ionicons name="settings" size={24} color={theme.warning} />
          <Text style={styles.actionText}>Configuration</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => router.push("/employees/management")}
        >
          <Ionicons name="people" size={24} color={theme.secondary} />
          <Text style={styles.actionText}>Employees</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderPeriodSelector = () => (
    <View style={styles.periodSelector}>
      <Text style={styles.periodLabel}>Time Period:</Text>
      <View style={styles.periodButtons}>
        {["week", "month", "quarter", "year"].map((period) => (
          <TouchableOpacity
            key={period}
            style={[
              styles.periodButton,
              selectedPeriod === period && styles.periodButtonActive,
            ]}
            onPress={() => setSelectedPeriod(period)}
          >
            <Text
              style={[
                styles.periodButtonText,
                selectedPeriod === period && styles.periodButtonTextActive,
              ]}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={theme.primary} barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerButton}
        >
          <Ionicons name="arrow-back" size={24} color={theme.white} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Analytics Dashboard</Text>
        </View>
        <TouchableOpacity
          onPress={() => router.push("/employees/reports")}
          style={styles.reportsButton}
        >
          <Ionicons name="document-text" size={24} color={theme.white} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={loadData} />
        }
      >
        {/* Period Selector */}
        {renderPeriodSelector()}

        {/* Key Metrics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Metrics</Text>
          <View style={styles.metricsGrid}>
            {renderMetricCard(
              "Total Employees",
              analytics.totalEmployees,
              "Active workforce",
              "people",
              theme.primary
            )}

            {renderMetricCard(
              "Card IDs Assigned",
              analytics.employeesWithCards,
              `${analytics.cardCompletion.toFixed(1)}% completion`,
              "card",
              theme.success,
              analytics.cardCompletion
            )}

            {renderMetricCard(
              "Tasks Assigned",
              analytics.employeesWithTasks,
              `${analytics.taskCompletion.toFixed(1)}% completion`,
              "clipboard",
              theme.info,
              analytics.taskCompletion
            )}

            {renderMetricCard(
              "Locations Assigned",
              analytics.employeesWithLocations,
              `${analytics.locationCompletion.toFixed(1)}% completion`,
              "location",
              theme.warning,
              analytics.locationCompletion
            )}

            {renderMetricCard(
              "Roles Assigned",
              analytics.employeesWithRoles,
              `${analytics.roleCompletion.toFixed(1)}% completion`,
              "person",
              theme.secondary,
              analytics.roleCompletion
            )}

            {renderMetricCard(
              "Shifts Assigned",
              analytics.employeesWithShifts,
              `${analytics.shiftCompletion.toFixed(1)}% completion`,
              "time",
              theme.accent,
              analytics.shiftCompletion
            )}
          </View>
        </View>

        {/* Completion Status */}
        {renderCompletionSection()}

        {/* Quick Actions */}
        {renderQuickActions()}

        {/* Insights */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Insights & Recommendations</Text>
          <View style={styles.insightsContainer}>
            {analytics.cardCompletion < 100 && (
              <View style={styles.insightItem}>
                <Ionicons
                  name="information-circle"
                  size={20}
                  color={theme.info}
                />
                <Text style={styles.insightText}>
                  {analytics.totalEmployees - analytics.employeesWithCards}{" "}
                  employees need card IDs assigned
                </Text>
              </View>
            )}

            {analytics.taskCompletion < 100 && (
              <View style={styles.insightItem}>
                <Ionicons
                  name="information-circle"
                  size={20}
                  color={theme.warning}
                />
                <Text style={styles.insightText}>
                  {analytics.totalEmployees - analytics.employeesWithTasks}{" "}
                  employees need tasks assigned
                </Text>
              </View>
            )}

            {analytics.locationCompletion < 100 && (
              <View style={styles.insightItem}>
                <Ionicons
                  name="information-circle"
                  size={20}
                  color={theme.warning}
                />
                <Text style={styles.insightText}>
                  {analytics.totalEmployees - analytics.employeesWithLocations}{" "}
                  employees need locations assigned
                </Text>
              </View>
            )}

            {analytics.roleCompletion < 100 && (
              <View style={styles.insightItem}>
                <Ionicons
                  name="information-circle"
                  size={20}
                  color={theme.secondary}
                />
                <Text style={styles.insightText}>
                  {analytics.totalEmployees - analytics.employeesWithRoles}{" "}
                  employees need roles assigned
                </Text>
              </View>
            )}

            {analytics.shiftCompletion < 100 && (
              <View style={styles.insightItem}>
                <Ionicons
                  name="information-circle"
                  size={20}
                  color={theme.accent}
                />
                <Text style={styles.insightText}>
                  {analytics.totalEmployees - analytics.employeesWithShifts}{" "}
                  employees need shifts assigned
                </Text>
              </View>
            )}

            {analytics.cardCompletion === 100 &&
              analytics.taskCompletion === 100 &&
              analytics.locationCompletion === 100 &&
              analytics.roleCompletion === 100 &&
              analytics.shiftCompletion === 100 && (
                <View style={styles.insightItem}>
                  <Ionicons
                    name="checkmark-circle"
                    size={20}
                    color={theme.success}
                  />
                  <Text style={styles.insightText}>
                    Excellent! All employees are fully configured and assigned
                  </Text>
                </View>
              )}
          </View>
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: theme.primary,
  },
  headerButton: {
    padding: 4,
    width: 40,
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: theme.white,
  },
  reportsButton: {
    padding: 4,
    width: 40,
  },
  content: {
    flex: 1,
  },
  periodSelector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: theme.cardBackground,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
  },
  periodLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: theme.textPrimary,
  },
  periodButtons: {
    flexDirection: "row",
    gap: 8,
  },
  periodButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: theme.background,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  periodButtonActive: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  periodButtonText: {
    fontSize: 12,
    fontWeight: "500",
    color: theme.textSecondary,
  },
  periodButtonTextActive: {
    color: theme.white,
  },
  section: {
    marginHorizontal: 16,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.textPrimary,
    marginBottom: 16,
  },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  metricCard: {
    backgroundColor: theme.cardBackground,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    width: (width - 44) / 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  metricHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 8,
  },
  metricIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  metricTitle: {
    fontSize: 12,
    fontWeight: "500",
    color: theme.textSecondary,
    flex: 1,
  },
  metricContent: {
    alignItems: "center",
  },
  metricValue: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.textPrimary,
    marginBottom: 4,
  },
  metricPercentage: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.success,
    marginBottom: 4,
  },
  metricSubtitle: {
    fontSize: 12,
    color: theme.textSecondary,
    textAlign: "center",
  },
  completionGrid: {
    gap: 16,
  },
  completionItem: {
    backgroundColor: theme.cardBackground,
    borderRadius: 8,
    padding: 16,
  },
  completionLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.textPrimary,
    marginBottom: 8,
  },
  progressBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: "#E0E0E0",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.textPrimary,
    minWidth: 40,
    textAlign: "right",
  },
  actionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  actionCard: {
    backgroundColor: theme.cardBackground,
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    width: (width - 44) / 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  actionText: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.textPrimary,
    marginTop: 8,
    textAlign: "center",
  },
  insightsContainer: {
    backgroundColor: theme.cardBackground,
    borderRadius: 12,
    padding: 16,
  },
  insightItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
    gap: 8,
  },
  insightText: {
    fontSize: 14,
    color: theme.textSecondary,
    lineHeight: 20,
    flex: 1,
  },
});

export default AnalyticsScreen;
