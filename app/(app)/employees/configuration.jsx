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
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import theme from "../../../constants/theme";
import {
  getAllConfiguration,
  createTask,
  createLocation,
  createRole,
  updateTask,
  updateLocation,
  updateRole,
  deleteTask,
  deleteLocation,
  deleteRole,
} from "../../../context/ConfigurationService";

const ConfigurationScreen = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("tasks");
  const [refreshing, setRefreshing] = useState(false);
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [newValue, setNewValue] = useState("");
  const [editingValue, setEditingValue] = useState("");
  const [editingIndex, setEditingIndex] = useState(-1);
  const [valueError, setValueError] = useState("");
  const [configuration, setConfiguration] = useState({
    tasks: [],
    locations: [],
    roles: [],
    shifts: [],
  });

  const loadConfiguration = async () => {
    setRefreshing(true);
    try {
      const data = await getAllConfiguration();
      setConfiguration(data);
      console.log("Loaded configuration:", data);
    } catch (error) {
      console.error("Error loading configuration:", error);
      Alert.alert("Error", "Failed to load configuration data");
    } finally {
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadConfiguration();
    }, [])
  );

  const getCurrentData = () => {
    switch (activeTab) {
      case "tasks":
        return configuration.tasks;
      case "locations":
        return configuration.locations;
      case "roles":
        return configuration.roles;
      default:
        return [];
    }
  };

  const getTabTitle = () => {
    switch (activeTab) {
      case "tasks":
        return "Tasks";
      case "locations":
        return "Locations";
      case "roles":
        return "Roles";
      default:
        return "";
    }
  };

  const getTabIcon = () => {
    switch (activeTab) {
      case "tasks":
        return "clipboard";
      case "locations":
        return "location";
      case "roles":
        return "person";
      default:
        return "settings";
    }
  };

  const validateValue = (value) => {
    if (!value || value.trim().length === 0) {
      return `${getTabTitle()} is required`;
    }
    if (value.length < 2 || value.length > 50) {
      return `${getTabTitle()} must be between 2-50 characters`;
    }

    const currentData = getCurrentData();
    const exists = currentData.some(
      (item) => item.name.toLowerCase() === value.toLowerCase()
    );
    if (exists) {
      return `${getTabTitle()} already exists`;
    }

    return null;
  };

  const handleAdd = () => {
    setNewValue("");
    setValueError("");
    setAddModalVisible(true);
  };

  const handleSaveAdd = async () => {
    const validationError = validateValue(newValue);
    if (validationError) {
      setValueError(validationError);
      return;
    }

    try {
      const newItem = {
        name: newValue.trim(),
        description: "",
        createdBy: "64f8b8b8b8b8b8b8b8b8b8b8", // Mock ID for now
      };

      let createdItem;
      switch (activeTab) {
        case "tasks":
          createdItem = await createTask(newItem);
          break;
        case "locations":
          createdItem = await createLocation(newItem);
          break;
        case "roles":
          createdItem = await createRole(newItem);
          break;
      }

      Alert.alert("Success", `${getTabTitle()} added successfully`);
      setAddModalVisible(false);
      setNewValue("");
      loadConfiguration(); // Refresh the data
    } catch (error) {
      console.error("Error adding item:", error);
      Alert.alert(
        "Error",
        error.message || `Failed to add ${getTabTitle().toLowerCase()}`
      );
    }
  };

  const handleEdit = (index) => {
    const currentData = getCurrentData();
    setEditingValue(currentData[index].name);
    setEditingIndex(index);
    setValueError("");
    setEditModalVisible(true);
  };

  const handleSaveEdit = async () => {
    const validationError = validateValue(editingValue);
    if (validationError) {
      setValueError(validationError);
      return;
    }

    try {
      const currentData = getCurrentData();
      const itemToUpdate = currentData[editingIndex];
      const updateData = {
        name: editingValue.trim(),
        lastModifiedBy: "64f8b8b8b8b8b8b8b8b8b8b8", // Mock ID for now
      };

      let updatedItem;
      switch (activeTab) {
        case "tasks":
          updatedItem = await updateTask(itemToUpdate._id, updateData);
          break;
        case "locations":
          updatedItem = await updateLocation(itemToUpdate._id, updateData);
          break;
        case "roles":
          updatedItem = await updateRole(itemToUpdate._id, updateData);
          break;
      }

      Alert.alert("Success", `${getTabTitle()} updated successfully`);
      setEditModalVisible(false);
      setEditingValue("");
      setEditingIndex(-1);
      loadConfiguration(); // Refresh the data
    } catch (error) {
      console.error("Error updating item:", error);
      Alert.alert(
        "Error",
        error.message || `Failed to update ${getTabTitle().toLowerCase()}`
      );
    }
  };

  const handleDelete = async (index) => {
    const currentData = getCurrentData();
    const itemToDelete = currentData[index];

    Alert.alert(
      `Delete ${getTabTitle()}`,
      `Are you sure you want to delete "${
        itemToDelete.name
      }"? This will affect all employees assigned to this ${getTabTitle().toLowerCase()}.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              switch (activeTab) {
                case "tasks":
                  await deleteTask(itemToDelete._id);
                  break;
                case "locations":
                  await deleteLocation(itemToDelete._id);
                  break;
                case "roles":
                  await deleteRole(itemToDelete._id);
                  break;
              }

              Alert.alert("Success", `${getTabTitle()} deleted successfully`);
              loadConfiguration(); // Refresh the data
            } catch (error) {
              console.error("Error deleting item:", error);
              Alert.alert(
                "Error",
                error.message ||
                  `Failed to delete ${getTabTitle().toLowerCase()}`
              );
            }
          },
        },
      ]
    );
  };

  const renderItem = ({ item, index }) => (
    <View style={styles.itemContainer}>
      <View style={styles.itemContent}>
        <View style={styles.itemIcon}>
          <Ionicons name={getTabIcon()} size={20} color={theme.primary} />
        </View>
        <Text style={styles.itemText}>{item.name}</Text>
      </View>

      <View style={styles.itemActions}>
        <TouchableOpacity
          style={[styles.actionButton, styles.editButton]}
          onPress={() => handleEdit(index)}
        >
          <Ionicons name="create" size={16} color={theme.warning} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => handleDelete(index)}
        >
          <Ionicons name="trash" size={16} color={theme.alert} />
        </TouchableOpacity>
      </View>
    </View>
  );

  const tabs = [
    { key: "tasks", title: "Tasks", icon: "clipboard" },
    { key: "locations", title: "Locations", icon: "location" },
    { key: "roles", title: "Roles", icon: "person" },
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
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Configuration</Text>
        </View>
        <TouchableOpacity onPress={handleAdd} style={styles.addButton}>
          <Ionicons name="add-circle" size={32} color={theme.white} />
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, activeTab === tab.key && styles.activeTab]}
            onPress={() => setActiveTab(tab.key)}
          >
            <Ionicons
              name={tab.icon}
              size={20}
              color={activeTab === tab.key ? theme.white : theme.textSecondary}
            />
            <Text
              style={[
                styles.tabText,
                activeTab === tab.key && styles.activeTabText,
              ]}
            >
              {tab.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content Header */}
      <View style={styles.contentHeader}>
        <View style={styles.contentHeaderLeft}>
          <Ionicons name={getTabIcon()} size={24} color={theme.primary} />
          <Text style={styles.contentHeaderTitle}>{getTabTitle()}</Text>
        </View>
        <Text style={styles.contentHeaderCount}>
          {getCurrentData().length} {getTabTitle().toLowerCase()}
        </Text>
      </View>

      {/* List */}
      <FlatList
        data={getCurrentData()}
        keyExtractor={(item, index) => `${activeTab}-${item._id || index}`}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={loadConfiguration}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name={getTabIcon()}
              size={64}
              color={theme.textSecondary}
            />
            <Text style={styles.emptyTitle}>No {getTabTitle()} Found</Text>
            <Text style={styles.emptySubtitle}>
              Add your first {getTabTitle().toLowerCase()} to get started
            </Text>
            <TouchableOpacity style={styles.addFirstButton} onPress={handleAdd}>
              <Text style={styles.addFirstButtonText}>Add {getTabTitle()}</Text>
            </TouchableOpacity>
          </View>
        }
      />

      {/* Add Modal */}
      <Modal
        visible={addModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setAddModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add {getTabTitle()}</Text>
              <TouchableOpacity
                onPress={() => setAddModalVisible(false)}
                style={styles.modalCloseButton}
              >
                <Ionicons name="close" size={24} color={theme.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalForm}>
              <View style={styles.inputField}>
                <Text style={styles.fieldLabel}>{getTabTitle()}</Text>
                <TextInput
                  style={[styles.input, valueError && styles.inputError]}
                  value={newValue}
                  onChangeText={(text) => {
                    setNewValue(text);
                    setValueError("");
                  }}
                  placeholder={`Enter ${getTabTitle().toLowerCase()}`}
                />
                {valueError ? (
                  <Text style={styles.errorText}>{valueError}</Text>
                ) : (
                  <Text style={styles.helpText}>
                    Must be 2-50 characters, unique
                  </Text>
                )}
              </View>
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setAddModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleSaveAdd}
              >
                <Text style={styles.saveButtonText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Edit Modal */}
      <Modal
        visible={editModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit {getTabTitle()}</Text>
              <TouchableOpacity
                onPress={() => setEditModalVisible(false)}
                style={styles.modalCloseButton}
              >
                <Ionicons name="close" size={24} color={theme.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalForm}>
              <View style={styles.inputField}>
                <Text style={styles.fieldLabel}>{getTabTitle()}</Text>
                <TextInput
                  style={[styles.input, valueError && styles.inputError]}
                  value={editingValue}
                  onChangeText={(text) => {
                    setEditingValue(text);
                    setValueError("");
                  }}
                  placeholder={`Enter ${getTabTitle().toLowerCase()}`}
                />
                {valueError ? (
                  <Text style={styles.errorText}>{valueError}</Text>
                ) : (
                  <Text style={styles.helpText}>
                    Must be 2-50 characters, unique
                  </Text>
                )}
              </View>
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setEditModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleSaveEdit}
              >
                <Text style={styles.saveButtonText}>Update</Text>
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
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: theme.white,
  },
  addButton: {
    padding: 4,
    width: 40,
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: theme.cardBackground,
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  tab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    gap: 6,
  },
  activeTab: {
    backgroundColor: theme.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.textSecondary,
  },
  activeTabText: {
    color: theme.white,
  },
  contentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: theme.cardBackground,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  contentHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  contentHeaderTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.textPrimary,
  },
  contentHeaderCount: {
    fontSize: 14,
    color: theme.textSecondary,
    fontWeight: "500",
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  itemContainer: {
    backgroundColor: theme.cardBackground,
    borderRadius: 12,
    marginBottom: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  itemContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12,
  },
  itemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${theme.primary}20`,
    alignItems: "center",
    justifyContent: "center",
  },
  itemText: {
    fontSize: 16,
    fontWeight: "500",
    color: theme.textPrimary,
    flex: 1,
  },
  itemActions: {
    flexDirection: "row",
    gap: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 6,
  },
  editButton: {
    backgroundColor: `${theme.warning}20`,
  },
  deleteButton: {
    backgroundColor: `${theme.alert}20`,
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 60,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: theme.textPrimary,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: theme.textSecondary,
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
  addFirstButtonText: {
    color: theme.white,
    fontSize: 16,
    fontWeight: "600",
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
  modalTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: theme.textPrimary,
  },
  modalCloseButton: {
    padding: 4,
  },
  modalForm: {
    padding: 20,
  },
  inputField: {
    marginBottom: 20,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.textPrimary,
    marginBottom: 6,
  },
  input: {
    backgroundColor: theme.background,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: theme.textPrimary,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  inputError: {
    borderColor: theme.alert,
  },
  errorText: {
    color: theme.alert,
    fontSize: 12,
    marginTop: 4,
  },
  helpText: {
    color: theme.textSecondary,
    fontSize: 12,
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
  cancelButtonText: {
    color: theme.textPrimary,
    fontSize: 16,
    fontWeight: "600",
  },
  saveButtonText: {
    color: theme.white,
    fontSize: 16,
    fontWeight: "600",
  },
});

export default ConfigurationScreen;
