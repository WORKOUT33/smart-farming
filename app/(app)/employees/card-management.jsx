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
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import theme from "../../../constants/theme";
import AppText from "../../../components/AppText";
import {
  getEmployees,
  updateEmployeeCardId,
  removeEmployeeCardId,
  getEmployeeByCardId,
} from "../../../context/EmployeeService";

const CardManagementScreen = () => {
  const router = useRouter();
  const [employees, setEmployees] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all"); // all, assigned, unassigned
  const [assignModalVisible, setAssignModalVisible] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [newCardId, setNewCardId] = useState("");
  const [cardIdError, setCardIdError] = useState("");

  const loadEmployees = async () => {
    setRefreshing(true);
    try {
      const data = await getEmployees();
      console.log("Loaded employees for card management:", data.length);
      setEmployees(data);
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

  const validateCardId = (cardId) => {
    if (!cardId || cardId.trim().length === 0) {
      return "Card ID is required";
    }
    if (cardId.length < 8 || cardId.length > 20) {
      return "Card ID must be between 8-20 characters";
    }
    if (!/^[a-zA-Z0-9]+$/.test(cardId)) {
      return "Card ID can only contain letters and numbers";
    }
    return null;
  };

  const handleAssignCard = (employee) => {
    setSelectedEmployee(employee);
    setNewCardId(employee.cardId || "");
    setCardIdError("");
    setAssignModalVisible(true);
  };

  const handleSaveCardId = async () => {
    const validationError = validateCardId(newCardId);
    if (validationError) {
      setCardIdError(validationError);
      return;
    }

    // Check if card ID is already assigned to another employee
    if (newCardId !== selectedEmployee.cardId) {
      try {
        const existingEmployee = await getEmployeeByCardId(newCardId);
        if (existingEmployee && existingEmployee.id !== selectedEmployee.id) {
          setCardIdError(
            "This Card ID is already assigned to another employee"
          );
          return;
        }
      } catch (error) {
        console.error("Error checking card ID:", error);
      }
    }

    try {
      await updateEmployeeCardId(selectedEmployee.id, newCardId);
      Alert.alert("Success", "Card ID assigned successfully");
      setAssignModalVisible(false);
      setSelectedEmployee(null);
      setNewCardId("");
      loadEmployees(); // Refresh the list
    } catch (error) {
      console.error("Error assigning card ID:", error);
      Alert.alert("Error", error.message || "Failed to assign card ID");
    }
  };

  const handleRemoveCard = (employee) => {
    Alert.alert(
      "Remove Card ID",
      `Are you sure you want to remove the card ID from ${employee.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: async () => {
            try {
              await removeEmployeeCardId(employee.id);
              Alert.alert("Success", "Card ID removed successfully");
              loadEmployees(); // Refresh the list
            } catch (error) {
              console.error("Error removing card ID:", error);
              Alert.alert("Error", error.message || "Failed to remove card ID");
            }
          },
        },
      ]
    );
  };

  // Filter employees based on search and filter type
  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (employee.cardId &&
        employee.cardId.toLowerCase().includes(searchQuery.toLowerCase()));

    if (filterType === "assigned") {
      return matchesSearch && employee.cardId && employee.cardId.trim() !== "";
    } else if (filterType === "unassigned") {
      return (
        matchesSearch && (!employee.cardId || employee.cardId.trim() === "")
      );
    }

    return matchesSearch;
  });

  const renderEmployeeItem = ({ item }) => (
    <View style={styles.employeeItem}>
      <View style={styles.employeeInfo}>
        <View style={styles.employeeHeader}>
          <AppText variant="bodyMedium" color="textPrimary">
            {item.name}
          </AppText>
          <View
            style={[
              styles.cardStatus,
              item.cardId ? styles.cardAssigned : styles.cardUnassigned,
            ]}
          >
            <Ionicons
              name={item.cardId ? "checkmark-circle" : "close-circle"}
              size={16}
              color={item.cardId ? theme.success : theme.alert}
            />
            <AppText
              variant="caption"
              color={item.cardId ? "success" : "alert"}
            >
              {item.cardId ? "Card Assigned" : "No Card"}
            </AppText>
          </View>
        </View>

        <View style={styles.employeeDetails}>
          <AppText variant="caption" color="textSecondary">
            ID: {item.empId}
          </AppText>
          {item.cardId && (
            <AppText variant="caption" color="info" fontWeight="500">
              Card: {item.cardId}
            </AppText>
          )}
        </View>
      </View>

      <View style={styles.actionButtons}>
        {item.cardId ? (
          <>
            <TouchableOpacity
              style={[styles.actionButton, styles.editButton]}
              onPress={() => handleAssignCard(item)}
            >
              <Ionicons name="create" size={16} color={theme.warning} />
              <AppText variant="caption" color="warning">
                Change
              </AppText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.removeButton]}
              onPress={() => handleRemoveCard(item)}
            >
              <Ionicons name="trash" size={16} color={theme.alert} />
              <AppText variant="caption" color="alert">
                Remove
              </AppText>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={[styles.actionButton, styles.assignButton]}
            onPress={() => handleAssignCard(item)}
          >
            <Ionicons name="add-circle" size={16} color={theme.primary} />
            <AppText variant="caption" color="primary">
              Assign
            </AppText>
          </TouchableOpacity>
        )}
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
          <AppText variant="h4" color="white">
            Card ID Management
          </AppText>
        </View>
        <View style={styles.headerRight} />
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
            placeholder="Search by name or card ID..."
            placeholderTextColor={theme.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterTabs}>
        <TouchableOpacity
          style={[
            styles.filterTab,
            filterType === "all" && styles.filterTabActive,
          ]}
          onPress={() => setFilterType("all")}
        >
          <AppText
            variant="caption"
            color={filterType === "all" ? "white" : "textPrimary"}
          >
            All ({employees.length})
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterTab,
            filterType === "assigned" && styles.filterTabActive,
          ]}
          onPress={() => setFilterType("assigned")}
        >
          <AppText
            variant="caption"
            color={filterType === "assigned" ? "white" : "textPrimary"}
          >
            Assigned (
            {employees.filter((e) => e.cardId && e.cardId.trim() !== "").length}
            )
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterTab,
            filterType === "unassigned" && styles.filterTabActive,
          ]}
          onPress={() => setFilterType("unassigned")}
        >
          <AppText
            variant="caption"
            color={filterType === "unassigned" ? "white" : "textPrimary"}
          >
            Unassigned (
            {
              employees.filter((e) => !e.cardId || e.cardId.trim() === "")
                .length
            }
            )
          </AppText>
        </TouchableOpacity>
      </View>

      {/* Employee List */}
      <FlatList
        data={filteredEmployees}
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
              name="card-outline"
              size={64}
              color={theme.textSecondary}
            />
            <AppText variant="h4" color="textPrimary" style={styles.emptyTitle}>
              {searchQuery ? "No Employees Found" : "No Employees"}
            </AppText>
            <AppText
              variant="bodyMedium"
              color="textSecondary"
              style={styles.emptySubtitle}
            >
              {searchQuery
                ? "Try adjusting your search"
                : filterType === "assigned"
                ? "No employees have card IDs assigned"
                : filterType === "unassigned"
                ? "All employees have card IDs assigned"
                : "No employees found"}
            </AppText>
          </View>
        }
      />

      {/* Assign Card ID Modal */}
      <Modal
        visible={assignModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setAssignModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <AppText variant="h4" color="textPrimary">
                {selectedEmployee?.cardId ? "Change Card ID" : "Assign Card ID"}
              </AppText>
              <TouchableOpacity
                onPress={() => setAssignModalVisible(false)}
                style={styles.modalCloseButton}
              >
                <Ionicons name="close" size={24} color={theme.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.assignForm}>
              <AppText
                variant="bodyMedium"
                color="textPrimary"
                style={styles.employeeLabel}
              >
                Employee: {selectedEmployee?.name}
              </AppText>

              <View style={styles.cardIdField}>
                <AppText variant="label" color="textPrimary">
                  Card ID
                </AppText>
                <TextInput
                  style={[styles.cardIdInput, cardIdError && styles.inputError]}
                  value={newCardId}
                  onChangeText={(text) => {
                    setNewCardId(text);
                    setCardIdError("");
                  }}
                  placeholder="Enter RFID Card ID"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                {cardIdError ? (
                  <AppText
                    variant="caption"
                    color="alert"
                    style={styles.errorText}
                  >
                    {cardIdError}
                  </AppText>
                ) : (
                  <AppText
                    variant="caption"
                    color="textSecondary"
                    style={styles.helpText}
                  >
                    Must be 8-20 characters, letters and numbers only
                  </AppText>
                )}
              </View>
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setAssignModalVisible(false)}
              >
                <AppText variant="buttonMedium" color="textPrimary">
                  Cancel
                </AppText>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleSaveCardId}
              >
                <AppText variant="buttonMedium" color="white">
                  {selectedEmployee?.cardId ? "Update" : "Assign"}
                </AppText>
              </TouchableOpacity>
            </View>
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
  headerRight: {
    width: 40,
  },
  scanButton: {
    padding: 4,
  },
  searchSection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchBar: {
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
  filterTabs: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 8,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: theme.cardBackground,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    alignItems: "center",
  },
  filterTabActive: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  employeeItem: {
    backgroundColor: theme.cardBackground,
    borderRadius: 12,
    marginBottom: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  employeeInfo: {
    marginBottom: 12,
  },
  employeeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  employeeDetails: {
    gap: 4,
  },
  cardStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  cardAssigned: {
    backgroundColor: `${theme.success}20`,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  cardUnassigned: {
    backgroundColor: `${theme.alert}20`,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 8,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    gap: 4,
  },
  assignButton: {
    backgroundColor: `${theme.primary}10`,
  },
  editButton: {
    backgroundColor: `${theme.warning}10`,
  },
  removeButton: {
    backgroundColor: `${theme.alert}10`,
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
  assignForm: {
    padding: 20,
  },
  employeeLabel: {
    marginBottom: 20,
    textAlign: "center",
  },
  cardIdField: {
    marginBottom: 20,
  },
  cardIdInput: {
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
  inputError: {
    borderColor: theme.alert,
  },
  errorText: {
    marginTop: 4,
  },
  helpText: {
    marginTop: 4,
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
});

export default CardManagementScreen;
