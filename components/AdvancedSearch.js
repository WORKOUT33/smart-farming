import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Modal,
  ScrollView,
  Switch,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "../constants/theme";

const AdvancedSearch = ({
  visible,
  onClose,
  onApply,
  initialFilters = {},
  configuration = { tasks: [], locations: [], roles: [], shifts: [] },
}) => {
  const [filters, setFilters] = useState({
    name: "",
    cardId: "",
    task: "",
    location: "",
    role: "",
    shift: "",
    hasCard: null,
    hasTask: null,
    hasLocation: null,
    hasRole: null,
    hasShift: null,
    isActive: true,
    ...initialFilters,
  });

  const [showAdvanced, setShowAdvanced] = useState(false);

  useEffect(() => {
    if (visible) {
      setFilters({ ...initialFilters });
    }
  }, [visible, initialFilters]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleToggleFilter = (key) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleClearFilters = () => {
    setFilters({
      name: "",
      cardId: "",
      task: "",
      location: "",
      role: "",
      shift: "",
      hasCard: null,
      hasTask: null,
      hasLocation: null,
      hasRole: null,
      hasShift: null,
      isActive: true,
    });
  };

  const handleApply = () => {
    // Remove empty filters
    const activeFilters = Object.fromEntries(
      Object.entries(filters).filter(([_, value]) => {
        if (typeof value === "string") return value.trim() !== "";
        if (typeof value === "boolean") return true;
        return value !== null;
      })
    );

    onApply(activeFilters);
    onClose();
  };

  const getActiveFilterCount = () => {
    return Object.values(filters).filter((value) => {
      if (typeof value === "string") return value.trim() !== "";
      if (typeof value === "boolean") return true;
      return value !== null;
    }).length;
  };

  const renderFilterField = (label, key, placeholder, options = null) => (
    <View style={styles.filterField}>
      <Text style={styles.filterLabel}>{label}</Text>
      {options ? (
        <View style={styles.optionsContainer}>
          {options.map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.optionButton,
                filters[key] === option && styles.optionButtonActive,
              ]}
              onPress={() => handleFilterChange(key, option)}
            >
              <Text
                style={[
                  styles.optionButtonText,
                  filters[key] === option && styles.optionButtonTextActive,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <TextInput
          style={styles.filterInput}
          value={filters[key]}
          onChangeText={(text) => handleFilterChange(key, text)}
          placeholder={placeholder}
          placeholderTextColor={theme.textSecondary}
        />
      )}
    </View>
  );

  const renderBooleanFilter = (label, key) => (
    <View style={styles.booleanFilter}>
      <Text style={styles.filterLabel}>{label}</Text>
      <View style={styles.booleanOptions}>
        <TouchableOpacity
          style={[
            styles.booleanButton,
            filters[key] === true && styles.booleanButtonActive,
          ]}
          onPress={() => handleFilterChange(key, true)}
        >
          <Text
            style={[
              styles.booleanButtonText,
              filters[key] === true && styles.booleanButtonTextActive,
            ]}
          >
            Yes
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.booleanButton,
            filters[key] === false && styles.booleanButtonActive,
          ]}
          onPress={() => handleFilterChange(key, false)}
        >
          <Text
            style={[
              styles.booleanButtonText,
              filters[key] === false && styles.booleanButtonTextActive,
            ]}
          >
            No
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.booleanButton,
            filters[key] === null && styles.booleanButtonActive,
          ]}
          onPress={() => handleFilterChange(key, null)}
        >
          <Text
            style={[
              styles.booleanButtonText,
              filters[key] === null && styles.booleanButtonTextActive,
            ]}
          >
            Any
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Advanced Search</Text>
            <View style={styles.headerActions}>
              <TouchableOpacity
                style={styles.clearButton}
                onPress={handleClearFilters}
              >
                <Text style={styles.clearButtonText}>Clear</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Ionicons name="close" size={24} color={theme.textSecondary} />
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView
            style={styles.modalBody}
            showsVerticalScrollIndicator={false}
          >
            {/* Basic Filters */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Basic Information</Text>
              {renderFilterField("Name", "name", "Search by employee name")}
              {renderFilterField("Card ID", "cardId", "Search by RFID card ID")}
            </View>

            {/* Assignment Filters */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Assignments</Text>
              {renderFilterField(
                "Task",
                "task",
                "Filter by task",
                configuration.tasks.map((t) => t.name)
              )}
              {renderFilterField(
                "Location",
                "location",
                "Filter by location",
                configuration.locations.map((l) => l.name)
              )}
              {renderFilterField(
                "Role",
                "role",
                "Filter by role",
                configuration.roles.map((r) => r.name)
              )}
              {renderFilterField(
                "Shift",
                "shift",
                "Filter by shift",
                configuration.shifts.map((s) => s.name)
              )}
            </View>

            {/* Status Filters */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Status & Presence</Text>
              {renderBooleanFilter("Has Card ID", "hasCard")}
              {renderBooleanFilter("Has Task", "hasTask")}
              {renderBooleanFilter("Has Location", "hasLocation")}
              {renderBooleanFilter("Has Role", "hasRole")}
              {renderBooleanFilter("Has Shift", "hasShift")}

              <View style={styles.booleanFilter}>
                <Text style={styles.filterLabel}>Active Status</Text>
                <Switch
                  value={filters.isActive}
                  onValueChange={(value) =>
                    handleFilterChange("isActive", value)
                  }
                  trackColor={{ false: "#E0E0E0", true: theme.primary }}
                  thumbColor={filters.isActive ? theme.white : "#BDBDBD"}
                />
                <Text style={styles.switchLabel}>
                  {filters.isActive ? "Active Only" : "Include Inactive"}
                </Text>
              </View>
            </View>

            {/* Advanced Options */}
            <TouchableOpacity
              style={styles.advancedToggle}
              onPress={() => setShowAdvanced(!showAdvanced)}
            >
              <Text style={styles.advancedToggleText}>
                {showAdvanced ? "Hide" : "Show"} Advanced Options
              </Text>
              <Ionicons
                name={showAdvanced ? "chevron-up" : "chevron-down"}
                size={20}
                color={theme.textSecondary}
              />
            </TouchableOpacity>

            {showAdvanced && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Advanced Options</Text>
                <Text style={styles.advancedInfo}>
                  Additional filtering options will be implemented in future
                  phases
                </Text>
              </View>
            )}
          </ScrollView>

          {/* Footer */}
          <View style={styles.modalFooter}>
            <View style={styles.filterCount}>
              <Text style={styles.filterCountText}>
                {getActiveFilterCount()} active filters
              </Text>
            </View>

            <View style={styles.footerActions}>
              <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.applyButton}
                onPress={handleApply}
              >
                <Text style={styles.applyButtonText}>Apply Filters</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: theme.cardBackground,
    borderRadius: 16,
    width: "90%",
    maxHeight: "90%",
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
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: theme.background,
  },
  clearButtonText: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.textSecondary,
  },
  closeButton: {
    padding: 4,
  },
  modalBody: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.textPrimary,
    marginBottom: 16,
  },
  filterField: {
    marginBottom: 16,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.textPrimary,
    marginBottom: 8,
  },
  filterInput: {
    backgroundColor: theme.background,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: theme.textPrimary,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  optionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: theme.background,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  optionButtonActive: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  optionButtonText: {
    fontSize: 12,
    fontWeight: "500",
    color: theme.textSecondary,
  },
  optionButtonTextActive: {
    color: theme.white,
  },
  booleanFilter: {
    marginBottom: 16,
  },
  booleanOptions: {
    flexDirection: "row",
    gap: 8,
  },
  booleanButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: theme.background,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    alignItems: "center",
  },
  booleanButtonActive: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  booleanButtonText: {
    fontSize: 12,
    fontWeight: "500",
    color: theme.textSecondary,
  },
  booleanButtonTextActive: {
    color: theme.white,
  },
  switchLabel: {
    fontSize: 12,
    color: theme.textSecondary,
    marginLeft: 8,
  },
  advancedToggle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  advancedToggleText: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.textSecondary,
  },
  advancedInfo: {
    fontSize: 14,
    color: theme.textSecondary,
    fontStyle: "italic",
    textAlign: "center",
    paddingVertical: 20,
  },
  modalFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  filterCount: {
    alignItems: "center",
    marginBottom: 16,
  },
  filterCountText: {
    fontSize: 14,
    color: theme.textSecondary,
    fontWeight: "500",
  },
  footerActions: {
    flexDirection: "row",
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: theme.background,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    alignItems: "center",
  },
  applyButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: theme.primary,
    alignItems: "center",
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.textPrimary,
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.white,
  },
});

export default AdvancedSearch;
