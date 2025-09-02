import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { useLocalSearchParams, useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import theme from "../../../constants/theme";
import ProfileHeader from "../../../components/ProfileHeader";
import InfoSection from "../../../components/InfoSection";
import { getEmployeeById } from "../../../context/EmployeeService";

const EmployeeProfileScreen = () => {
  const router = useRouter();
  const { employeeId } = useLocalSearchParams();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchEmployee = useCallback(async () => {
    try {
      setLoading(true);
      const employeeData = await getEmployeeById(employeeId);

      if (employeeData) {
        console.log(employeeData);
        setEmployee(employeeData);
      } else {
        router.back();
      }
    } catch (error) {
      console.error("Error fetching employee:", error);
      router.back();
    } finally {
      setLoading(false);
    }
  }, [employeeId, router]);

  useFocusEffect(
    useCallback(() => {
      if (employeeId) {
        fetchEmployee();
      }
    }, [employeeId, fetchEmployee])
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor={theme.primary} barStyle="light-content" />
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.headerButton}
          >
            <Ionicons name="arrow-back" size={24} color={theme.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Employee Profile</Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!employee) {
    return null;
  }

  // Static attendance data as requested
  const attendanceSummaryData = [
    {
      label: "Hours Worked",
      value: "8 hours",
    },
    { label: "Check-in", value: "08:00" },
    {
      label: "Last Check-out",
      value: "16:00",
    },
  ];

  // Personal details from employee data
  const personalDetailsData = [
    { label: "Employee ID", value: employee.empId || "N/A" },
    { label: "NRC", value: employee.nrc || "N/A" },
    { label: "Contact", value: employee.contact || "N/A" },
    { label: "Address", value: employee.address || "N/A" },
    { label: "Gender", value: employee.gender || "N/A" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={theme.primary} barStyle="light-content" />
      {/* Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerButton}
        >
          <Ionicons name="arrow-back" size={24} color={theme.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Employee Profile</Text>
        <TouchableOpacity
          onPress={() => router.push("/employees/employee-dashboard")}
          style={styles.headerButton}
        >
          <Ionicons name="grid" size={24} color={theme.white} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <ProfileHeader
          name={employee.name}
          role={employee.role}
          shift={employee.shift}
          task={employee.task}
          location={employee.location}
          image={employee.image}
        />

        <InfoSection
          title="Personal Details"
          data={personalDetailsData}
          onSeeMore={() =>
            router.push(`/employees/personal-details?employeeId=${employee.id}`)
          }
        />

        <InfoSection
          title="Attendance Summary"
          data={attendanceSummaryData}
          onSeeMore={() =>
            router.push(`/employees/attendance?employeeId=${employee.id}`)
          }
        />

        {/* Dashboard Navigation Button */}
        <View style={styles.dashboardContainer}>
          <TouchableOpacity
            style={styles.dashboardButton}
            onPress={() => router.push("/employees/employee-dashboard")}
          >
            <Ionicons name="grid" size={20} color={theme.white} />
            <Text style={styles.dashboardButtonText}>
              Go to Employee Dashboard
            </Text>
          </TouchableOpacity>
          <Text style={styles.dashboardNote}>
            Manage employees, assign tasks, and configure settings from the
            dashboard
          </Text>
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
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: theme.white,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 16,
    color: theme.textSecondary,
  },
  scrollContainer: {
    padding: 16,
  },
  dashboardContainer: {
    marginTop: 24,
    alignItems: "center",
  },
  dashboardButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 8,
    gap: 8,
    marginBottom: 12,
  },
  dashboardButtonText: {
    color: theme.white,
    fontSize: 16,
    fontWeight: "600",
  },
  dashboardNote: {
    fontSize: 14,
    color: theme.textSecondary,
    textAlign: "center",
    lineHeight: 20,
    paddingHorizontal: 20,
  },
});

export default EmployeeProfileScreen;
