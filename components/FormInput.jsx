import React from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "../constants/theme";

/**
 * A reusable form input component that can be a text input or a dropdown.
 * @param {object} props - Component props.
 * @param {string} props.label - The label to display above the input.
 * @param {boolean} [props.isDropdown=false] - If true, renders a dropdown-style input.
 * @param {string} [props.value] - The current value of the input.
 * @param {function} [props.onPress] - Function to call when the dropdown is pressed.
 * @param {string} [props.error] - Error message to display below the input.
 * @param {boolean} [props.showError=false] - Whether to show the error message.
 * @param {object} [props.inputProps] - Other props to pass to the TextInput component.
 */
const FormInput = ({
  label,
  isDropdown = false,
  value,
  onPress,
  error,
  showError = false,
  ...inputProps
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      {isDropdown ? (
        <TouchableOpacity
          style={[styles.dropdown, showError && error && styles.inputError]}
          onPress={onPress}
        >
          <Text style={styles.dropdownText}>{value || "Select"}</Text>
          <Ionicons name="chevron-down" size={20} color={theme.textSecondary} />
        </TouchableOpacity>
      ) : (
        <TextInput
          style={[styles.input, showError && error && styles.inputError]}
          value={value}
          {...inputProps}
        />
      )}
      {showError && error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: theme.textPrimary,
    fontWeight: "500",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: theme.textPrimary,
    backgroundColor: theme.cardBackground,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    padding: 12,
    backgroundColor: theme.cardBackground,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dropdownText: {
    fontSize: 16,
    color: theme.textPrimary,
  },
  inputError: {
    borderColor: "#FF6B6B",
  },
  errorText: {
    fontSize: 12,
    color: "#FF6B6B",
    marginTop: 4,
    marginLeft: 4,
  },
});

export default FormInput;
