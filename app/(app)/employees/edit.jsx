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
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import theme from "../../../constants/theme";
import FormInput from "../../../components/FormInput";
import {
  getEmployeeById,
  updateEmployee,
} from "../../../context/EmployeeService";
import { useFormValidation } from "../../../hooks/useFormValidation";
import { editEmployeeSchema } from "../../../utils/validation";
import uploadToCloudinary from "../../../utils/uploadToCloudinary";

const EditEmployeeScreen = () => {
  const router = useRouter();
  const { employeeId } = useLocalSearchParams();
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    contact: "",
    address: "",
  });

  // Initialize form validation
  const {
    getFieldError,
    isFieldTouched,
    validateFormData,
    handleFieldBlur,
    handleFieldChange,
  } = useFormValidation(editEmployeeSchema);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const employeeData = await getEmployeeById(employeeId);
        if (employeeData) {
          setForm({
            contact: employeeData.contact || "",
            address: employeeData.address || "",
          });
          setImage(employeeData.image || null);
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

  const pickImage = async () => {
    try {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        alert("Sorry, we need camera roll permissions to make this work!");
        return;
      }
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      alert("Error selecting image. Please try again.");
    }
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

      let imageUrl = currentEmployee.image || null;

      // If a new image is selected, upload it to Cloudinary first
      if (image && image !== currentEmployee.image) {
        try {
          imageUrl = await uploadToCloudinary(image);
          console.log("Image uploaded to Cloudinary:", imageUrl);
        } catch (uploadError) {
          console.error("Failed to upload image:", uploadError);
          Alert.alert("Error", "Failed to upload image. Please try again.");
          setSaving(false);
          return;
        }
      }

      // Merge form data with current employee data
      const updatedFields = {
        name: currentEmployee.name,
        nrc: currentEmployee.nrc,
        gender: currentEmployee.gender,
        contact: form.contact.trim() || currentEmployee.contact,
        address: form.address.trim() || currentEmployee.address,
        role: currentEmployee.role,
        shift: currentEmployee.shift,
        location: currentEmployee.location,
        task: currentEmployee.task,
        image: imageUrl,
      };

      const success = await updateEmployee(employeeId, updatedFields);
      if (success) {
        Alert.alert("Success", "Employee updated successfully", [
          { text: "OK", onPress: () => router.back() },
        ]);
      } else {
        Alert.alert("Error", "Failed to update employee");
      }
    } catch (error) {
      console.error("Error updating employee:", error);
      Alert.alert("Error", "Failed to update employee");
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
          <Text style={styles.headerTitle}>Edit Employee</Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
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
        <Text style={styles.headerTitle}>Edit Employee</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Image Picker */}
        <View style={styles.imageContainer}>
          <TouchableOpacity
            style={styles.photoPlaceholder}
            onPress={pickImage}
            activeOpacity={0.7}
          >
            {image ? (
              <Image source={{ uri: image }} style={styles.profileImage} />
            ) : (
              <Ionicons name="camera" size={40} color={theme.textSecondary} />
            )}
          </TouchableOpacity>
        </View>
        <FormInput
          label="Contact"
          placeholder="Enter phone number (10 digits)"
          value={form.contact}
          onChangeText={(text) => {
            setForm({ ...form, contact: text });
            handleFieldChange("contact", text);
          }}
          onBlur={() => handleFieldBlur("contact", form.contact)}
          error={getFieldError("contact")}
          showError={isFieldTouched("contact")}
        />
        <FormInput
          label="Address"
          placeholder="Enter address"
          value={form.address}
          onChangeText={(text) => {
            setForm({ ...form, address: text });
            handleFieldChange("address", text);
          }}
          onBlur={() => handleFieldBlur("address", form.address)}
          error={getFieldError("address")}
          showError={isFieldTouched("address")}
        />
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={() => router.back()}
            disabled={saving}
          >
            <Text style={[styles.buttonText, styles.cancelButtonText]}>
              Cancel
            </Text>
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
            <Text style={[styles.buttonText, styles.saveButtonText]}>
              {saving ? "Saving..." : "Save"}
            </Text>
          </TouchableOpacity>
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
  imageContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  photoPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: "#E0E0E0",
    borderWidth: 2,
    borderColor: theme.textSecondary,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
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
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  cancelButton: {
    backgroundColor: theme.cardBackground,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  cancelButtonText: {
    color: theme.textPrimary,
  },
  saveButton: {
    backgroundColor: theme.primary,
  },
  saveButtonText: {
    color: theme.white,
  },
  disabledButton: {
    opacity: 0.6,
  },
});

export default EditEmployeeScreen;
