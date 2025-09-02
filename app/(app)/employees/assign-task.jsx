import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import theme from "../../../constants/theme";
import AppText from "../../../components/AppText";
import FormInput from "../../../components/FormInput";
import SelectionModal from "../../../components/SelectionModal";
import {
  getEmployeeById,
  updateEmployee,
} from "../../../context/EmployeeService";
import { getAllConfiguration } from "../../../context/ConfigurationService";
import { useFormValidation } from "../../../hooks/useFormValidation";
import { assignTaskSchema } from "../../../utils/validation";

const AssignTaskScreen = () => {
  const router = useRouter();
  const { employeeId } = useLocalSearchParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [configuration, setConfiguration] = useState({
    tasks: [],
    locations: [],
    roles: [],
    shifts: [],
  });
  const [form, setForm] = useState({
    zone: "",
    role: "",
    shift: "",
    task: "",
  });
  const [modal, setModal] = useState({
    visible: false,
    title: "",
    options: [],
    field: "",
  });

  // Initialize form validation
  const { getFieldError, isFieldTouched, validateFormData, handleFieldChange } =
    useFormValidation(assignTaskSchema);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [employeeData, configData] = await Promise.all([
          getEmployeeById(employeeId),
          getAllConfiguration(),
        ]);

        if (employeeData) {
          setForm({
            zone: employeeData.location || "",
            role: employeeData.role || "",
            shift: employeeData.shift || "",
            task: employeeData.task || "",
          });
        } else {
          Alert.alert("Error", "Employee not found");
          router.back();
          return;
        }

        setConfiguration(configData);
        console.log("Loaded configuration:", configData);
      } catch (error) {
        console.error("Error fetching data:", error);
        Alert.alert("Error", "Failed to load data");
        router.back();
      } finally {
        setLoading(false);
      }
    };

    if (employeeId) {
      fetchData();
    }
  }, [employeeId]);

  const openModal = (title, field) => {
    let options = [];
    switch (field) {
      case "zone":
        options = configuration.locations.map((loc) => loc.name);
        break;
      case "role":
        options = configuration.roles.map((role) => role.name);
        break;
      case "shift":
        options = ["Day", "Night"]; // Fixed shifts
        break;
      case "task":
        options = configuration.tasks.map((task) => task.name);
        break;
      default:
        options = [];
    }
    setModal({ visible: true, title, options, field });
  };

  const handleSelect = (value) => {
    setForm({ ...form, [modal.field]: value });
    setModal({ ...modal, visible: false });
    // Validate the selected field
    handleFieldChange(modal.field, value);
  };

  const handleSave = async () => {
    // Validate the entire form
    const isValid = await validateFormData(form);

    if (!isValid) {
      // Don't show alert - let the validation errors display naturally
      return;
    }

    setSaving(true);
    try {
      // Fetch current employee data
      const currentEmployee = await getEmployeeById(employeeId);
      // Merge form data with current employee data
      const updatedFields = {
        name: currentEmployee.name,
        nrc: currentEmployee.nrc,
        gender: currentEmployee.gender,
        contact: currentEmployee.contact,
        address: currentEmployee.address,
        role: form.role.trim() || currentEmployee.role,
        shift: form.shift.trim() || currentEmployee.shift,
        location: form.zone.trim() || currentEmployee.location,
        task: form.task.trim() || currentEmployee.task,
        image: currentEmployee.image || null,
      };

      const success = await updateEmployee(employeeId, updatedFields);
      if (success) {
        Alert.alert("Success", "Task assigned successfully", [
          { text: "OK", onPress: () => router.back() },
        ]);
      } else {
        Alert.alert("Error", "Failed to assign task");
      }
    } catch (error) {
      console.error("Error assigning task:", error);
      Alert.alert("Error", "Failed to assign task");
    } finally {
      setSaving(false);
    }
  };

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
          <AppText variant="h4" color="white" style={styles.headerTitle}>
            Assign Task
          </AppText>
          <View style={{ width: 24 }} />
        </View>
        <View style={styles.loadingContainer}>
          <AppText variant="bodyMedium" color="textSecondary">
            Loading...
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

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
            Assign Task
          </AppText>
        </View>
        <View style={styles.headerRight} />
      </View>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <FormInput
          label="Zone"
          isDropdown={true}
          value={form.zone || "Select Zone"}
          onPress={() => openModal("Select Zone", "zone")}
          error={getFieldError("zone")}
          showError={isFieldTouched("zone")}
        />
        <FormInput
          label="Role"
          isDropdown={true}
          value={form.role || "Select Role"}
          onPress={() => openModal("Select Role", "role")}
          error={getFieldError("role")}
          showError={isFieldTouched("role")}
        />
        <FormInput
          label="Shift"
          isDropdown={true}
          value={form.shift || "Select Shift"}
          onPress={() => openModal("Select Shift", "shift")}
          error={getFieldError("shift")}
          showError={isFieldTouched("shift")}
        />
        <FormInput
          label="Task"
          isDropdown={true}
          value={form.task || "Select Task"}
          onPress={() => openModal("Select Task", "task")}
          error={getFieldError("task")}
          showError={isFieldTouched("task")}
        />
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={() => router.back()}
            disabled={saving}
          >
            <AppText variant="buttonMedium" color="textPrimary">
              Cancel
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.button,
              styles.saveButton,
              saving && styles.disabledButton,
            ]}
            onPress={handleSave}
            disabled={saving}
          >
            <AppText variant="buttonMedium" color="white">
              {saving ? "Saving..." : "Save"}
            </AppText>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <SelectionModal
        visible={modal.visible}
        title={modal.title}
        options={modal.options}
        onSelect={handleSelect}
        onClose={() => setModal({ ...modal, visible: false })}
      />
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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  scrollContainer: {
    padding: 16,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
    gap: 16,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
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
  disabledButton: {
    opacity: 0.6,
  },
});

export default AssignTaskScreen;
