import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  RefreshControl,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import theme from "../../../constants/theme";
import EmployeeCard from "../../../components/EmployeeCard";
import { getEmployees } from "../../../context/EmployeeService";
import {
  filterEmployees,
  sortEmployees,
} from "../../../context/EmployeeListUtils";
import SelectionModal from "../../../components/SelectionModal";

const SORT_FIELDS = [
  { label: "Name", value: "name" },
  { label: "ID", value: "id" },
  { label: "Role", value: "role" },
  { label: "Shift", value: "shift" },
  { label: "Location", value: "location" },
  { label: "Date Added", value: "dateAdded" },
];
const SORT_ORDERS = [
  { label: "Ascending", value: "asc" },
  { label: "Descending", value: "desc" },
];

const EmployeesScreen = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [employees, setEmployees] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [sortField, setSortField] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [sortModalVisible, setSortModalVisible] = useState(false); // New modal visibility state
  const [filters, setFilters] = useState({
    task: [],
    location: [],
    shift: [],
    role: [],
    gender: [],
  });
  const [filterModalVisible, setFilterModalVisible] = useState(false);

  // Extract unique values for each filter field from employees
  const uniqueTasks = Array.from(
    new Set(employees.map((e) => e.task).filter(Boolean))
  );
  const uniqueLocations = Array.from(
    new Set(employees.map((e) => e.location).filter(Boolean))
  );
  const uniqueShifts = Array.from(
    new Set(employees.map((e) => e.shift).filter(Boolean))
  ).filter((s) => s !== "Afternoon");
  const uniqueRoles = Array.from(
    new Set(employees.map((e) => e.role).filter(Boolean))
  );
  const uniqueGenders = Array.from(
    new Set(employees.map((e) => e.gender).filter(Boolean))
  );

  const loadEmployees = async () => {
    setRefreshing(true);
    const data = await getEmployees();
    console.log("calling the load employese", data);
    setEmployees(data);
    setRefreshing(false);
  };

  useFocusEffect(
    useCallback(() => {
      loadEmployees();
    }, [])
  );

  // Modular search across multiple fields
  const filteredEmployees = filterEmployees(employees, searchQuery);
  // Robust sort
  const sortedEmployees = sortEmployees(
    filteredEmployees,
    sortField,
    sortOrder
  );

  // Filtering logic: filter employees by selected filters, then sort
  const applyFilters = (list, filters) => {
    return list.filter((emp) => {
      return (
        (filters.task.length === 0 || filters.task.includes(emp.task)) &&
        (filters.location.length === 0 ||
          filters.location.includes(emp.location)) &&
        (filters.shift.length === 0 || filters.shift.includes(emp.shift)) &&
        (filters.role.length === 0 || filters.role.includes(emp.role)) &&
        (filters.gender.length === 0 || filters.gender.includes(emp.gender))
      );
    });
  };

  const filteredAndSortedEmployees = applyFilters(sortedEmployees, filters);

  // Sort modal logic
  // Remove old sortModal logic and handlers
  // Replace old sort modal trigger with new one
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={theme.primary} barStyle="light-content" />
      {/* Custom Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Employees</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity
            onPress={() => router.push("/employees/employee-dashboard")}
            style={styles.dashboardButton}
          >
            <Ionicons name="grid" size={24} color={theme.white} />
            <Text style={styles.dashboardButtonText}>Dashboard</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Search and Filter Section */}
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Ionicons
            name="search"
            size={20}
            color={theme.textSecondary}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="Search..."
            placeholderTextColor={theme.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => setFilterModalVisible(true)}
        >
          <Ionicons name="filter" size={24} color={theme.textPrimary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="swap-vertical" size={24} color={theme.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* Employee List */}
      <FlatList
        data={filteredAndSortedEmployees}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => <EmployeeCard employee={item} />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={loadEmployees} />
        }
        ListEmptyComponent={
          <View style={{ alignItems: "center", marginTop: 40 }}>
            <Text style={{ color: theme.textSecondary }}>
              No employees found. Add your first employee!
            </Text>
          </View>
        }
      />
      {/* Inline Filter Modal */}
      {filterModalVisible && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.3)",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 200,
          }}
        >
          <View
            style={{
              backgroundColor: "white",
              borderRadius: 12,
              padding: 24,
              minWidth: 320,
              maxHeight: 500,
            }}
          >
            <Text
              style={{ fontWeight: "bold", fontSize: 18, marginBottom: 16 }}
            >
              Filter Employees
            </Text>
            {/* Task Filter */}
            <Text style={{ fontWeight: "bold", marginBottom: 8 }}>Task</Text>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                marginBottom: 12,
              }}
            >
              {uniqueTasks.map((task) => (
                <TouchableOpacity
                  key={task}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginRight: 16,
                    marginBottom: 8,
                  }}
                  onPress={() => {
                    setFilters((prev) => ({
                      ...prev,
                      task: prev.task.includes(task)
                        ? prev.task.filter((t) => t !== task)
                        : [...prev.task, task],
                    }));
                  }}
                >
                  <Ionicons
                    name={
                      filters.task.includes(task)
                        ? "checkbox"
                        : "square-outline"
                    }
                    size={18}
                    color={theme.primary}
                    style={{ marginRight: 6 }}
                  />
                  <Text>{task}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {/* Location Filter */}
            <Text style={{ fontWeight: "bold", marginBottom: 8 }}>
              Location
            </Text>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                marginBottom: 12,
              }}
            >
              {uniqueLocations.map((location) => (
                <TouchableOpacity
                  key={location}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginRight: 16,
                    marginBottom: 8,
                  }}
                  onPress={() => {
                    setFilters((prev) => ({
                      ...prev,
                      location: prev.location.includes(location)
                        ? prev.location.filter((l) => l !== location)
                        : [...prev.location, location],
                    }));
                  }}
                >
                  <Ionicons
                    name={
                      filters.location.includes(location)
                        ? "checkbox"
                        : "square-outline"
                    }
                    size={18}
                    color={theme.primary}
                    style={{ marginRight: 6 }}
                  />
                  <Text>{location}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {/* Shift Filter */}
            <Text style={{ fontWeight: "bold", marginBottom: 8 }}>Shift</Text>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                marginBottom: 12,
              }}
            >
              {uniqueShifts.map((shift) => (
                <TouchableOpacity
                  key={shift}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginRight: 16,
                    marginBottom: 8,
                  }}
                  onPress={() => {
                    setFilters((prev) => ({
                      ...prev,
                      shift: prev.shift.includes(shift)
                        ? prev.shift.filter((s) => s !== shift)
                        : [...prev.shift, shift],
                    }));
                  }}
                >
                  <Ionicons
                    name={
                      filters.shift.includes(shift)
                        ? "checkbox"
                        : "square-outline"
                    }
                    size={18}
                    color={theme.primary}
                    style={{ marginRight: 6 }}
                  />
                  <Text>{shift}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {/* Role Filter */}
            <Text style={{ fontWeight: "bold", marginBottom: 8 }}>Role</Text>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                marginBottom: 12,
              }}
            >
              {uniqueRoles.map((role) => (
                <TouchableOpacity
                  key={role}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginRight: 16,
                    marginBottom: 8,
                  }}
                  onPress={() => {
                    setFilters((prev) => ({
                      ...prev,
                      role: prev.role.includes(role)
                        ? prev.role.filter((r) => r !== role)
                        : [...prev.role, role],
                    }));
                  }}
                >
                  <Ionicons
                    name={
                      filters.role.includes(role)
                        ? "checkbox"
                        : "square-outline"
                    }
                    size={18}
                    color={theme.primary}
                    style={{ marginRight: 6 }}
                  />
                  <Text>{role}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {/* Gender Filter */}
            <Text style={{ fontWeight: "bold", marginBottom: 8 }}>Gender</Text>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                marginBottom: 12,
              }}
            >
              {uniqueGenders.map((gender) => (
                <TouchableOpacity
                  key={gender}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginRight: 16,
                    marginBottom: 8,
                  }}
                  onPress={() => {
                    setFilters((prev) => ({
                      ...prev,
                      gender: prev.gender.includes(gender)
                        ? prev.gender.filter((g) => g !== gender)
                        : [...prev.gender, gender],
                    }));
                  }}
                >
                  <Ionicons
                    name={
                      filters.gender.includes(gender)
                        ? "checkbox"
                        : "square-outline"
                    }
                    size={18}
                    color={theme.primary}
                    style={{ marginRight: 6 }}
                  />
                  <Text>{gender}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {/* Buttons */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "flex-end",
                marginTop: 20,
                gap: 12,
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  setFilters({
                    task: [],
                    location: [],
                    shift: [],
                    role: [],
                    gender: [],
                  });
                }}
                style={{ paddingVertical: 8, paddingHorizontal: 16 }}
              >
                <Text style={{ color: theme.textSecondary }}>Clear</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setFilters({
                    task: [],
                    location: [],
                    shift: [],
                    role: [],
                    gender: [],
                  });
                  setFilterModalVisible(false);
                }}
                style={{ paddingVertical: 8, paddingHorizontal: 16 }}
              >
                <Text style={{ color: theme.textSecondary }}>Reset</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setFilterModalVisible(false)}
                style={{
                  backgroundColor: theme.primary,
                  borderRadius: 8,
                  paddingVertical: 8,
                  paddingHorizontal: 16,
                }}
              >
                <Text style={{ color: theme.white, fontWeight: "bold" }}>
                  Apply
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background, // from theme.js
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
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: theme.white,
  },
  headerButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  dashboardButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.primary || "#666",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  dashboardButtonText: {
    color: theme.white,
    fontSize: 14,
    fontWeight: "bold",
    marginLeft: 8,
  },
  addButton: {
    marginRight: 0,
  },
  searchSection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.cardBackground,
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: theme.textPrimary,
  },
  iconButton: {
    padding: 4,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
});

export default EmployeesScreen;
