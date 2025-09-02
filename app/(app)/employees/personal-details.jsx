import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import {
  Ionicons,
  MaterialIcons,
  FontAwesome5,
  Entypo,
} from "@expo/vector-icons";
import theme from "../../../constants/theme";
import { getEmployeeById } from "../../../context/EmployeeService";

const PersonalDetailsScreen = () => {
  const router = useRouter();
  const { employeeId } = useLocalSearchParams();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const employeeData = await getEmployeeById(employeeId);
        if (employeeData) {
          setEmployee(employeeData);
        } else {
          Alert.alert("Error", "Employee not found");
          router.back();
        }
      } catch (error) {
        console.error("Error fetching employee:", error);
        Alert.alert("Error", "Failed to load employee data");
        router.back();
      } finally {
        setLoading(false);
      }
    };

    if (employeeId) {
      fetchEmployee();
    }
  }, [employeeId]);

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
          <Text style={styles.headerTitle}>Personal Details</Text>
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

  const details = [
    {
      icon: <MaterialIcons name="badge" size={28} color={theme.primary} />,
      label: "Employee ID",
      value: employee.empId || "N/A",
    },
    {
      icon: <Ionicons name="person" size={28} color={theme.primary} />,
      label: "Name",
      value: employee.name || "N/A",
    },
    {
      icon: <FontAwesome5 name="user-tie" size={26} color={theme.primary} />,
      label: "Role",
      value: employee.role || "N/A",
    },
    {
      icon: (
        <FontAwesome5 name="calendar-day" size={26} color={theme.primary} />
      ),
      label: "Shift",
      value: employee.shift || "N/A",
    },
    {
      icon: <Ionicons name="call" size={28} color={theme.primary} />,
      label: "Contact",
      value: employee.contact || "N/A",
    },
    {
      icon: <Entypo name="address" size={26} color={theme.primary} />,
      label: "Address",
      value: employee.address || "N/A",
    },
    {
      icon: (
        <MaterialIcons name="credit-card" size={26} color={theme.primary} />
      ),
      label: "NRC",
      value: employee.nrc || "N/A",
    },
    {
      icon: <Ionicons name="male" size={28} color={theme.primary} />,
      label: "Gender",
      value: employee.gender || "N/A",
    },
    {
      icon: <FontAwesome5 name="tasks" size={26} color={theme.primary} />,
      label: "Current Task",
      value: employee.task || "N/A",
    },
    {
      icon: (
        <FontAwesome5 name="map-marker-alt" size={26} color={theme.primary} />
      ),
      label: "Location",
      value: employee.location || "N/A",
    },
  ];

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
        <Text style={styles.headerTitle}>Personal Details</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          {employee.image ? (
            <Image source={{ uri: employee.image }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Ionicons name="person" size={64} color={theme.primary} />
            </View>
          )}
        </View>
        {/* Details List */}
        <View style={styles.detailsList}>
          {details.map((item, idx) => (
            <View key={idx} style={styles.detailRow}>
              <View style={styles.leftSection}>
                <View style={styles.iconBox}>{item.icon}</View>
                <Text style={styles.detailLabel}>{item.label}:</Text>
              </View>
              <Text style={styles.detailValue}>{item.value}</Text>
            </View>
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
    alignItems: "center",
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.primary,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.background,
    borderWidth: 2,
    borderColor: theme.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  detailsList: {
    width: "100%",
    marginTop: 16,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
    paddingHorizontal: 8,
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconBox: {
    width: 40,
    alignItems: "center",
    marginRight: 12,
  },
  detailLabel: {
    fontSize: 18,
    color: theme.textPrimary,
    fontWeight: "600",
    minWidth: 120,
  },
  detailValue: {
    fontSize: 18,
    color: theme.textPrimary,
    fontWeight: "700",
    textAlign: "right",
    flex: 1,
    marginLeft: 16,
  },
});

export default PersonalDetailsScreen;
