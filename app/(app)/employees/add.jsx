import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
  StatusBar,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import theme from "../../../constants/theme";
import AppText from "../../../components/AppText";
import FormInput from "../../../components/FormInput";
import SelectionModal from "../../../components/SelectionModal";
import { addEmployee } from "../../../context/EmployeeService";
import { getAllConfiguration } from "../../../context/ConfigurationService";
import { useFormValidation } from "../../../hooks/useFormValidation";
import { employeeFormSchema } from "../../../utils/validation";
import uploadToCloudinary from "../../../utils/uploadToCloudinary";

const GENDERS = ["Male", "Female"];

const AddEmployeeScreen = () => {
  const router = useRouter();
  const [image, setImage] = useState(null);
  const [configuration, setConfiguration] = useState({
    tasks: [],
    locations: [],
    roles: [],
    shifts: [],
  });
  const [form, setForm] = useState({
    name: "",
    cardId: "", // Add cardId field for RFID card
    nrc: "",
    gender: "Male",
    contact: "",
    address: "",
    role: "",
    shift: "",
    location: "",
    task: "",
  });

  const [modal, setModal] = useState({
    visible: false,
    title: "",
    options: [],
    field: "",
  });

  // Initialize form validation
  const {
    errors,
    getFieldError,
    isFieldTouched,
    validateFormData,
    handleFieldBlur,
    handleFieldChange,
  } = useFormValidation(employeeFormSchema);

  // Fetch configuration data on component mount
  useEffect(() => {
    const fetchConfiguration = async () => {
      try {
        const configData = await getAllConfiguration();
        setConfiguration(configData);

        // Set default values if available
        if (configData.roles.length > 0) {
          setForm((prev) => ({ ...prev, role: configData.roles[0].name }));
        }

        console.log("Loaded configuration:", configData);
      } catch (error) {
        console.error("Error loading configuration:", error);
        Alert.alert(
          "Warning",
          "Failed to load configuration data. Some options may not be available."
        );
      }
    };

    fetchConfiguration();
  }, []);

  const pickImage = async () => {
    try {
      // Request permission first
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (status !== "granted") {
        alert("Sorry, we need camera roll permissions to make this work!");
        return;
      }

      // Launch the image library with correct API
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

      console.log("Image picker result:", result);

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setImage(result.assets[0].uri);
        console.log("Image selected:", result.assets[0].uri);
      } else {
        console.log("Image selection was canceled or failed");
      }
    } catch (error) {
      console.error("Error picking image:", error);
      alert("Error selecting image. Please try again.");
    }
  };

  const openModal = (title, field) => {
    let options = [];
    switch (field) {
      case "role":
        options = configuration.roles.map((role) => role.name);
        break;
      case "shift":
        options = ["Day", "Night"]; // Fixed shifts
        break;
      case "location":
        options = configuration.locations.map((loc) => loc.name);
        break;
      case "task":
        options = configuration.tasks.map((task) => task.name);
        break;
      case "gender":
        options = GENDERS;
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

    try {
      let imageUrl = null;

      // If an image is selected, upload it to Cloudinary first
      if (image) {
        try {
          imageUrl = await uploadToCloudinary(image);
          console.log("Image uploaded to Cloudinary:", imageUrl);
        } catch (uploadError) {
          console.error("Failed to upload image:", uploadError);
          Alert.alert("Error", "Failed to upload image. Please try again.");
          return;
        }
      }

      const newEmployee = {
        name: form.name,
        cardId: form.cardId, // Include RFID card ID
        nrc: form.nrc,
        gender: form.gender,
        contact: form.contact,
        address: form.address,
        role: form.role,
        shift: form.shift,
        location: form.location,
        task: form.task,
        image: imageUrl, // Use the Cloudinary URL instead of local URI
      };

      await addEmployee(newEmployee);
      Alert.alert("Success", "Employee added successfully");
      router.back();
    } catch (e) {
      console.log("error", e);
      Alert.alert("Error", "Failed to add employee. Please try again.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={theme.primary} barStyle="light-content" />
      {/* Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={theme.white} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <AppText variant="h4" color="white">
            Add Employee
          </AppText>
        </View>
        <View style={styles.headerRight} />
      </View>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <FormInput
          label="Name"
          placeholder="Enter full name"
          value={form.name}
          onChangeText={(text) => {
            setForm({ ...form, name: text });
            handleFieldChange("name", text);
          }}
          onBlur={() => handleFieldBlur("name", form.name)}
          error={getFieldError("name")}
          showError={isFieldTouched("name")}
        />
        <FormInput
          label="RFID Card ID"
          placeholder="Enter RFID card ID (e.g., 636d3c39)"
          value={form.cardId}
          onChangeText={(text) => {
            setForm({ ...form, cardId: text });
            handleFieldChange("cardId", text);
          }}
          onBlur={() => handleFieldBlur("cardId", form.cardId)}
          error={getFieldError("cardId")}
          showError={isFieldTouched("cardId")}
        />
        <FormInput
          label="NRC"
          placeholder="Enter NRC number (e.g., 123456/12/1)"
          value={form.nrc}
          onChangeText={(text) => {
            setForm({ ...form, nrc: text });
            handleFieldChange("nrc", text);
          }}
          onBlur={() => handleFieldBlur("nrc", form.nrc)}
          error={getFieldError("nrc")}
          showError={isFieldTouched("nrc")}
        />
        <FormInput
          label="Gender"
          isDropdown={true}
          value={form.gender}
          onPress={() => openModal("Select Gender", "gender")}
          error={getFieldError("gender")}
          showError={isFieldTouched("gender")}
        />
        <FormInput
          label="Contact"
          placeholder="Enter phone number (10 digits)"
          keyboardType="phone-pad"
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
          placeholder="Enter residential address"
          value={form.address}
          onChangeText={(text) => {
            setForm({ ...form, address: text });
            handleFieldChange("address", text);
          }}
          onBlur={() => handleFieldBlur("address", form.address)}
          error={getFieldError("address")}
          showError={isFieldTouched("address")}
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
          label="Location"
          isDropdown={true}
          value={form.location || "Select Location"}
          onPress={() => openModal("Select Location", "location")}
          error={getFieldError("location")}
          showError={isFieldTouched("location")}
        />
        <FormInput
          label="Task"
          isDropdown={true}
          value={form.task || "Select Task"}
          onPress={() => openModal("Select Shift", "task")}
          error={getFieldError("task")}
          showError={isFieldTouched("task")}
        />

        {/* Photo Placeholder */}
        <View style={styles.photoSection}>
          <AppText
            variant="label"
            color="textPrimary"
            style={styles.photoLabel}
          >
            Add Profile Photo
          </AppText>
          <TouchableOpacity
            style={styles.photoPlaceholder}
            onPress={pickImage}
            activeOpacity={0.7}
          >
            {image ? (
              <Image source={{ uri: image }} style={styles.profileImage} />
            ) : (
              <View style={styles.cameraIconContainer}>
                <Ionicons name="camera" size={32} color={theme.textSecondary} />
                <AppText variant="caption" color="textSecondary">
                  Tap to select
                </AppText>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={() => router.back()}
          >
            <AppText variant="buttonMedium" color="textPrimary">
              Cancel
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.saveButton]}
            onPress={handleSave}
          >
            <AppText variant="buttonMedium" color="white">
              Save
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
  backButton: {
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
  scrollContainer: {
    padding: 16,
  },
  photoSection: {
    alignItems: "center",
    marginVertical: 20,
  },
  photoLabel: {
    // Using AppText variant="label" instead
    marginBottom: 8,
  },
  photoPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 8,
    backgroundColor: "#E0E0E0",
    borderWidth: 2,
    borderColor: theme.textSecondary,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },
  profileImage: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },
  cameraIconContainer: {
    alignItems: "center",
    justifyContent: "center",
  },

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
    marginTop: 24,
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
});

export default AddEmployeeScreen;
