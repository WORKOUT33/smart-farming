import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  RefreshControl,
  Alert,
  TextInput,
  Modal,
  Switch,
  ScrollView,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import theme from "../../../constants/theme";
import AppText from "../../../components/AppText";
import EmployeeCard from "../../../components/EmployeeCard";
import {
  getEmployees,
  deleteEmployee,
  bulkDeleteEmployees,
  bulkUpdateEmployees,
  getArchivedEmployees,
  restoreEmployee,
  updateEmployee,
} from "../../../context/EmployeeService";
import {
  filterEmployees,
  sortEmployees,
} from "../../../context/EmployeeListUtils";

const EmployeeManagementScreen = () => {
  const router = useRouter();
  const [employees, setEmployees] = useState([]);
  const [archivedEmployees, setArchivedEmployees] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEmployees, setSelectedEmployees] = useState(new Set());
  const [showArchived, setShowArchived] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [bulkActionModalVisible, setBulkActionModalVisible] = useState(false);

  // Bulk Update States
  const [bulkUpdateType, setBulkUpdateType] = useState(null);
  const [bulkUpdateData, setBulkUpdateData] = useState({
    role: "",
    shift: "",
    location: "",
    department: "",
    salary: "",
    status: "active",
  });

  // Available options for bulk updates
  const bulkUpdateOptions = {
    role: [
      "Field Worker",
      "Technician",
      "Supervisor",
      "Security",
      "Manager",
      "Admin",
    ],
    shift: ["Day", "Night"], // Fixed shifts only
    location: [
      "Zone A",
      "Zone B",
      "Zone C",
      "Zone D",
      "Main Office",
      "Storage Area",
    ],
    department: [
      "Operations",
      "Maintenance",
      "Security",
      "Administration",
      "Quality Control",
    ],
    status: ["active", "inactive", "suspended"],
  };

  const loadEmployees = async () => {
    setRefreshing(true);
    try {
      const [activeData, archivedData] = await Promise.all([
        getEmployees(),
        getArchivedEmployees(),
      ]);
      console.log(
        "Loaded employees:",
        activeData.length,
        "archived:",
        archivedData.length
      );
      setEmployees(activeData);
      setArchivedEmployees(archivedData);
    } catch (error) {
      console.error("Error loading employees:", error);
      Alert.alert("Error", "Failed to load employees");
    } finally {
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadEmployees();
    }, [])
  );

  const handleDeleteEmployee = (employeeId, employeeName) => {
    Alert.alert(
      "Delete Employee",
      `Are you sure you want to delete ${employeeName}? This action cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteEmployee(employeeId);
              Alert.alert("Success", "Employee deleted successfully");
              loadEmployees(); // Refresh the list
            } catch (error) {
              console.error("Error deleting employee:", error);
              Alert.alert("Error", "Failed to delete employee");
            }
          },
        },
      ]
    );
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployee({ ...employee });
    setEditModalVisible(true);
  };

  const handleSaveEdit = async () => {
    if (!editingEmployee) return;

    try {
      await updateEmployee(editingEmployee.id, editingEmployee);
      Alert.alert("Success", "Employee updated successfully");
      setEditModalVisible(false);
      setEditingEmployee(null);
      loadEmployees(); // Refresh the list
    } catch (error) {
      console.error("Error updating employee:", error);
      Alert.alert("Error", error.message || "Failed to update employee");
    }
  };

  const handleViewEmployee = (employeeId) => {
    router.push(`/employees/${employeeId}`);
  };

  const handleRestoreEmployee = async (employeeId, employeeName) => {
    try {
      await restoreEmployee(employeeId);
      Alert.alert("Success", `${employeeName} restored successfully`);
      loadEmployees(); // Refresh the list
    } catch (error) {
      console.error("Error restoring employee:", error);
      Alert.alert("Error", "Failed to restore employee");
    }
  };

  const toggleEmployeeSelection = (employeeId) => {
    const newSelected = new Set(selectedEmployees);
    if (newSelected.has(employeeId)) {
      newSelected.delete(employeeId);
    } else {
      newSelected.add(employeeId);
    }
    setSelectedEmployees(newSelected);
  };

  const handleBulkDelete = async () => {
    if (selectedEmployees.size === 0) return;

    Alert.alert(
      "Bulk Delete",
      `Are you sure you want to archive ${selectedEmployees.size} employees?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Archive",
          style: "destructive",
          onPress: async () => {
            try {
              await bulkDeleteEmployees(Array.from(selectedEmployees));
              Alert.alert("Success", "Employees archived successfully");
              setSelectedEmployees(new Set());
              loadEmployees(); // Refresh the list
            } catch (error) {
              console.error("Error bulk deleting employees:", error);
              Alert.alert("Error", "Failed to archive employees");
            }
          },
        },
      ]
    );
  };

  const handleBulkUpdate = async (updateFields) => {
    if (selectedEmployees.size === 0) return;

    try {
      await bulkUpdateEmployees(Array.from(selectedEmployees), updateFields);
      Alert.alert("Success", "Employees updated successfully");
      setSelectedEmployees(new Set());
      setBulkActionModalVisible(false);
      setBulkUpdateType(null);
      setBulkUpdateData({
        role: "",
        shift: "",
        location: "",
        department: "",
        salary: "",
        status: "active",
      });
      loadEmployees(); // Refresh the list
    } catch (error) {
      console.error("Error bulk updating employees:", error);
      Alert.alert("Error", "Failed to update employees");
    }
  };

  const handleBulkUpdateSubmit = () => {
    if (!bulkUpdateType) return;

    const updateFields = {};

    // Only include fields that have values
    if (
      bulkUpdateData[bulkUpdateType] &&
      bulkUpdateData[bulkUpdateType].trim() !== ""
    ) {
      updateFields[bulkUpdateType] = bulkUpdateData[bulkUpdateType];
    }

    if (Object.keys(updateFields).length === 0) {
      Alert.alert("Error", "Please enter a value to update");
      return;
    }

    const fieldName =
      bulkUpdateType.charAt(0).toUpperCase() + bulkUpdateType.slice(1);
    Alert.alert(
      "Confirm Bulk Update",
      `Are you sure you want to update ${fieldName} for ${selectedEmployees.size} selected employee(s)?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Update",
          onPress: () => handleBulkUpdate(updateFields),
        },
      ]
    );
  };

  const resetBulkUpdateForm = () => {
    setBulkUpdateType(null);
    setBulkUpdateData({
      role: "",
      shift: "",
      location: "",
      department: "",
      salary: "",
      status: "active",
    });
  };

  // Filter and sort employees
  const currentEmployees = showArchived ? archivedEmployees : employees;
  const filteredEmployees = filterEmployees(currentEmployees, searchQuery);
  const sortedEmployees = sortEmployees(filteredEmployees, "name", "asc");

  const renderEmployeeItem = ({ item }) => (
    <View style={styles.employeeItem}>
      <TouchableOpacity
        style={styles.selectionCheckbox}
        onPress={() => toggleEmployeeSelection(item.id)}
      >
        <Ionicons
          name={selectedEmployees.has(item.id) ? "checkbox" : "square-outline"}
          size={24}
          color={theme.primary}
        />
      </TouchableOpacity>

      <EmployeeCard employee={item} />

      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.actionButton, styles.viewButton]}
          onPress={() => handleViewEmployee(item.id)}
        >
          <Ionicons name="eye" size={16} color={theme.info} />
          <AppText variant="bodySmall" color={theme.info}>
            View
          </AppText>
        </TouchableOpacity>

        {!showArchived ? (
          <>
            <TouchableOpacity
              style={[styles.actionButton, styles.editButton]}
              onPress={() => handleEditEmployee(item)}
            >
              <Ionicons name="create" size={16} color={theme.warning} />
              <AppText variant="bodySmall" color={theme.warning}>
                Edit
              </AppText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.assignTaskButton]}
              onPress={() =>
                router.push(`/employees/assign-task?employeeId=${item.id}`)
              }
            >
              <Ionicons name="clipboard" size={16} color={theme.info} />
              <AppText variant="bodySmall" color={theme.info}>
                Assign Task
              </AppText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.deleteButton]}
              onPress={() => handleDeleteEmployee(item.id, item.name)}
            >
              <Ionicons name="trash" size={16} color={theme.alert} />
              <AppText variant="bodySmall" color={theme.alert}>
                Delete
              </AppText>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={[styles.actionButton, styles.restoreButton]}
            onPress={() => handleRestoreEmployee(item.id, item.name)}
          >
            <Ionicons name="refresh" size={16} color={theme.accent} />
            <AppText variant="bodySmall" color={theme.accent}>
              Restore
            </AppText>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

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
        <View style={styles.headerCenter}>
          <AppText variant="h4" color="white">
            Employee Management
          </AppText>
        </View>
        <TouchableOpacity
          onPress={() => router.push("/employees/add")}
          style={styles.addButton}
        >
          <Ionicons name="add-circle" size={32} color={theme.white} />
        </TouchableOpacity>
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
            style={styles.searchInput}
            placeholder="Search employees..."
            placeholderTextColor={theme.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <TouchableOpacity
          style={[
            styles.toggleButton,
            showArchived && styles.toggleButtonActive,
          ]}
          onPress={() => setShowArchived(!showArchived)}
        >
          <AppText
            variant="bodySmall"
            color={showArchived ? "white" : "primary"}
            style={styles.toggleButtonText}
          >
            {showArchived ? "Archived" : "Active"}
          </AppText>
        </TouchableOpacity>
      </View>

      {/* Bulk Actions Bar */}
      {selectedEmployees.size > 0 && (
        <View style={styles.bulkActionsBar}>
          <AppText variant="bodySmall" color="textPrimary">
            {selectedEmployees.size} employee(s) selected
          </AppText>
          <View style={styles.bulkActionButtons}>
            <TouchableOpacity
              style={[styles.bulkActionButton, styles.bulkUpdateButton]}
              onPress={() => {
                setBulkActionModalVisible(true);
                resetBulkUpdateForm(); // Reset form when opening modal
              }}
            >
              <Ionicons name="create" size={16} color={theme.white} />
              <AppText variant="caption" color="white">
                Bulk Update
              </AppText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.bulkActionButton, styles.bulkDeleteButton]}
              onPress={handleBulkDelete}
            >
              <Ionicons name="trash" size={16} color={theme.white} />
              <AppText variant="caption" color="white">
                Archive
              </AppText>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Employee List */}
      <FlatList
        data={sortedEmployees}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={renderEmployeeItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={loadEmployees} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="people-outline"
              size={64}
              color={theme.textSecondary}
            />
            <AppText variant="h4" color="textPrimary" style={styles.emptyTitle}>
              {showArchived ? "No Archived Employees" : "No Employees Found"}
            </AppText>
            <AppText
              variant="bodyMedium"
              color="textSecondary"
              style={styles.emptySubtitle}
            >
              {searchQuery
                ? "Try adjusting your search"
                : showArchived
                ? "No employees have been archived yet"
                : "Add your first employee to get started"}
            </AppText>
            {!searchQuery && !showArchived && (
              <TouchableOpacity
                style={styles.addFirstButton}
                onPress={() => router.push("/employees/add")}
              >
                <AppText variant="buttonMedium" color="white">
                  Add Employee
                </AppText>
              </TouchableOpacity>
            )}
          </View>
        }
      />

      {/* Edit Employee Modal */}
      <Modal
        visible={editModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <AppText variant="h4" color="textPrimary">
                Edit Employee
              </AppText>
              <TouchableOpacity
                onPress={() => setEditModalVisible(false)}
                style={styles.modalCloseButton}
              >
                <Ionicons name="close" size={24} color={theme.textSecondary} />
              </TouchableOpacity>
            </View>

            {editingEmployee && (
              <View style={styles.editForm}>
                <View style={styles.editField}>
                  <AppText variant="label" color="textPrimary">
                    Name
                  </AppText>
                  <TextInput
                    style={styles.editInput}
                    value={editingEmployee.name}
                    onChangeText={(text) =>
                      setEditingEmployee({ ...editingEmployee, name: text })
                    }
                    placeholder="Employee name"
                  />
                </View>

                <View style={styles.editField}>
                  <AppText variant="label" color="textPrimary">
                    Card ID
                  </AppText>
                  <TextInput
                    style={styles.editInput}
                    value={editingEmployee.cardId || ""}
                    onChangeText={(text) =>
                      setEditingEmployee({ ...editingEmployee, cardId: text })
                    }
                    placeholder="RFID Card ID"
                  />
                </View>

                <View style={styles.editField}>
                  <AppText variant="label" color="textPrimary">
                    Contact
                  </AppText>
                  <TextInput
                    style={styles.editInput}
                    value={editingEmployee.contact}
                    onChangeText={(text) =>
                      setEditingEmployee({ ...editingEmployee, contact: text })
                    }
                    placeholder="Phone number"
                    keyboardType="phone-pad"
                  />
                </View>

                <View style={styles.editField}>
                  <AppText variant="label" color="textPrimary">
                    Address
                  </AppText>
                  <TextInput
                    style={styles.editInput}
                    value={editingEmployee.address}
                    onChangeText={(text) =>
                      setEditingEmployee({ ...editingEmployee, address: text })
                    }
                    placeholder="Address"
                    multiline
                  />
                </View>
              </View>
            )}

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setEditModalVisible(false)}
              >
                <AppText variant="buttonMedium" color="textPrimary">
                  Cancel
                </AppText>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleSaveEdit}
              >
                <AppText variant="buttonMedium" color="white">
                  Save Changes
                </AppText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Bulk Action Modal */}
      <Modal
        visible={bulkActionModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => {
          setBulkActionModalVisible(false);
          resetBulkUpdateForm();
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <AppText variant="h4" color="textPrimary">
                Bulk Update Employees
              </AppText>
              <TouchableOpacity
                onPress={() => {
                  setBulkActionModalVisible(false);
                  resetBulkUpdateForm();
                }}
                style={styles.modalCloseButton}
              >
                <Ionicons name="close" size={24} color={theme.textSecondary} />
              </TouchableOpacity>
            </View>

            {!bulkUpdateType ? (
              // Show bulk update options
              <View style={styles.bulkUpdateForm}>
                <AppText
                  variant="bodyMedium"
                  color="textSecondary"
                  style={styles.bulkUpdateInfo}
                >
                  Update {selectedEmployees.size} selected employee(s)
                </AppText>

                <View style={styles.bulkUpdateFields}>
                  <TouchableOpacity
                    style={styles.bulkUpdateField}
                    onPress={() => setBulkUpdateType("role")}
                  >
                    <Ionicons name="person" size={20} color={theme.info} />
                    <View style={styles.bulkUpdateFieldContent}>
                      <AppText variant="bodyMedium" color="textPrimary">
                        Update Role
                      </AppText>
                      <AppText variant="caption" color="textSecondary">
                        Change employee roles
                      </AppText>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={theme.textSecondary}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.bulkUpdateField}
                    onPress={() => setBulkUpdateType("shift")}
                  >
                    <Ionicons name="time" size={20} color={theme.info} />
                    <View style={styles.bulkUpdateFieldContent}>
                      <AppText variant="bodyMedium" color="textPrimary">
                        Update Shift
                      </AppText>
                      <AppText variant="caption" color="textSecondary">
                        Change work shifts
                      </AppText>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={theme.textSecondary}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.bulkUpdateField}
                    onPress={() => setBulkUpdateType("location")}
                  >
                    <Ionicons name="location" size={20} color={theme.info} />
                    <View style={styles.bulkUpdateFieldContent}>
                      <AppText variant="bodyMedium" color="textPrimary">
                        Update Location
                      </AppText>
                      <AppText variant="caption" color="textSecondary">
                        Change work locations
                      </AppText>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={theme.textSecondary}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.bulkUpdateField}
                    onPress={() => setBulkUpdateType("department")}
                  >
                    <Ionicons name="business" size={20} color={theme.info} />
                    <View style={styles.bulkUpdateFieldContent}>
                      <AppText variant="bodyMedium" color="textPrimary">
                        Update Department
                      </AppText>
                      <AppText variant="caption" color="textSecondary">
                        Change departments
                      </AppText>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={theme.textSecondary}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.bulkUpdateField}
                    onPress={() => setBulkUpdateType("salary")}
                  >
                    <Ionicons name="card" size={20} color={theme.info} />
                    <View style={styles.bulkUpdateFieldContent}>
                      <AppText variant="bodyMedium" color="textPrimary">
                        Update Salary
                      </AppText>
                      <AppText variant="caption" color="textSecondary">
                        Change salary amounts
                      </AppText>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={theme.textSecondary}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.bulkUpdateField}
                    onPress={() => setBulkUpdateType("status")}
                  >
                    <Ionicons
                      name="checkmark-circle"
                      size={20}
                      color={theme.info}
                    />
                    <View style={styles.bulkUpdateFieldContent}>
                      <AppText variant="bodyMedium" color="textPrimary">
                        Update Status
                      </AppText>
                      <AppText variant="caption" color="textSecondary">
                        Change employment status
                      </AppText>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={theme.textSecondary}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              // Show specific update form
              <ScrollView style={styles.bulkUpdateForm}>
                <View style={styles.bulkUpdateHeader}>
                  <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => setBulkUpdateType(null)}
                  >
                    <Ionicons
                      name="arrow-back"
                      size={20}
                      color={theme.primary}
                    />
                    <AppText variant="bodyMedium" color="primary">
                      Back to Options
                    </AppText>
                  </TouchableOpacity>

                  <AppText
                    variant="h5"
                    color="textPrimary"
                    style={styles.updateTypeTitle}
                  >
                    Update{" "}
                    {bulkUpdateType.charAt(0).toUpperCase() +
                      bulkUpdateType.slice(1)}
                  </AppText>

                  <AppText
                    variant="bodySmall"
                    color="textSecondary"
                    style={styles.updateTypeSubtitle}
                  >
                    This will update {selectedEmployees.size} selected
                    employee(s)
                  </AppText>
                </View>

                <View style={styles.updateForm}>
                  {bulkUpdateType === "salary" ? (
                    // Salary input (numeric)
                    <View style={styles.formField}>
                      <AppText
                        variant="label"
                        color="textPrimary"
                        style={styles.fieldLabel}
                      >
                        New Salary Amount
                      </AppText>
                      <TextInput
                        style={styles.formInput}
                        value={bulkUpdateData.salary}
                        onChangeText={(text) =>
                          setBulkUpdateData({ ...bulkUpdateData, salary: text })
                        }
                        placeholder="Enter salary amount"
                        keyboardType="numeric"
                        placeholderTextColor={theme.textSecondary}
                      />
                    </View>
                  ) : bulkUpdateType === "status" ? (
                    // Status selection
                    <View style={styles.formField}>
                      <AppText
                        variant="label"
                        color="textPrimary"
                        style={styles.fieldLabel}
                      >
                        Employment Status
                      </AppText>
                      <View style={styles.optionsContainer}>
                        {bulkUpdateOptions.status.map((status) => (
                          <TouchableOpacity
                            key={status}
                            style={[
                              styles.optionButton,
                              bulkUpdateData.status === status &&
                                styles.optionButtonSelected,
                            ]}
                            onPress={() =>
                              setBulkUpdateData({ ...bulkUpdateData, status })
                            }
                          >
                            <AppText
                              variant="bodyMedium"
                              color={
                                bulkUpdateData.status === status
                                  ? "white"
                                  : "textPrimary"
                              }
                            >
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </AppText>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </View>
                  ) : (
                    // Dropdown selection for other fields
                    <View style={styles.formField}>
                      <AppText
                        variant="label"
                        color="textPrimary"
                        style={styles.fieldLabel}
                      >
                        New{" "}
                        {bulkUpdateType.charAt(0).toUpperCase() +
                          bulkUpdateType.slice(1)}
                      </AppText>
                      <View style={styles.optionsContainer}>
                        {bulkUpdateOptions[bulkUpdateType]?.map((option) => (
                          <TouchableOpacity
                            key={option}
                            style={[
                              styles.optionButton,
                              bulkUpdateData[bulkUpdateType] === option &&
                                styles.optionButtonSelected,
                            ]}
                            onPress={() =>
                              setBulkUpdateData({
                                ...bulkUpdateData,
                                [bulkUpdateType]: option,
                              })
                            }
                          >
                            <AppText
                              variant="bodyMedium"
                              color={
                                bulkUpdateData[bulkUpdateType] === option
                                  ? "white"
                                  : "textPrimary"
                              }
                            >
                              {option}
                            </AppText>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </View>
                  )}
                </View>

                <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.cancelButton]}
                    onPress={() => {
                      setBulkActionModalVisible(false);
                      resetBulkUpdateForm();
                    }}
                  >
                    <AppText variant="buttonMedium" color="textPrimary">
                      Cancel
                    </AppText>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.modalButton, styles.saveButton]}
                    onPress={handleBulkUpdateSubmit}
                  >
                    <AppText variant="buttonMedium" color="white">
                      Update Employees
                    </AppText>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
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
  addButton: {
    padding: 4,
    width: 40,
  },
  searchSection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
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
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: theme.textPrimary,
    fontFamily: theme.fontFamily.regular,
  },
  toggleButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: theme.cardBackground,
    borderWidth: 1,
    borderColor: theme.primary,
  },
  toggleButtonActive: {
    backgroundColor: theme.primary,
  },
  toggleButtonText: {
    fontWeight: "500",
  },
  bulkActionsBar: {
    backgroundColor: theme.cardBackground,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  bulkActionButtons: {
    flexDirection: "row",
    gap: 8,
  },
  bulkActionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    gap: 4,
  },
  bulkUpdateButton: {
    backgroundColor: theme.info,
  },
  bulkDeleteButton: {
    backgroundColor: theme.alert,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  employeeItem: {
    backgroundColor: theme.cardBackground,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  selectionCheckbox: {
    position: "absolute",
    top: 12,
    right: 12,
    zIndex: 1,
    backgroundColor: theme.cardBackground,
    borderRadius: 12,
    padding: 4,
  },
  actionButtons: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 16,
    borderRadius: 6,
  },
  viewButton: {
    backgroundColor: `${theme.info}10`,
  },
  editButton: {
    backgroundColor: `${theme.warning}10`,
  },
  assignTaskButton: {
    backgroundColor: `${theme.info}10`,
  },
  deleteButton: {
    backgroundColor: `${theme.alert}10`,
  },
  restoreButton: {
    backgroundColor: `${theme.accent}10`,
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 60,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 24,
  },
  addFirstButton: {
    backgroundColor: theme.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: theme.cardBackground,
    borderRadius: 12,
    width: "90%",
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  modalCloseButton: {
    padding: 4,
  },
  editForm: {
    padding: 20,
  },
  editField: {
    marginBottom: 16,
  },
  editInput: {
    backgroundColor: theme.background,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: theme.textPrimary,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    fontFamily: theme.fontFamily.regular,
  },
  modalActions: {
    flexDirection: "row",
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelButton: {
    backgroundColor: theme.cardBackground,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  saveButton: {
    backgroundColor: theme.primary,
  },
  bulkUpdateForm: {
    padding: 20,
  },
  bulkUpdateInfo: {
    marginBottom: 20,
    textAlign: "center",
  },
  bulkUpdateFields: {
    gap: 12,
  },
  bulkUpdateField: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: theme.background,
    borderRadius: 8,
    gap: 12,
  },
  bulkUpdateFieldContent: {
    flex: 1,
  },
  bulkUpdateHeader: {
    marginBottom: 20,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 16,
  },
  updateTypeTitle: {
    textAlign: "center",
    marginBottom: 8,
  },
  updateTypeSubtitle: {
    textAlign: "center",
  },
  updateForm: {
    gap: 16,
  },
  formField: {
    marginBottom: 16,
  },
  fieldLabel: {
    marginBottom: 8,
  },
  formInput: {
    backgroundColor: theme.background,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: theme.textPrimary,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    fontFamily: theme.fontFamily.regular,
  },
  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  optionButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: theme.primary,
  },
  optionButtonSelected: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
});

export default EmployeeManagementScreen;
