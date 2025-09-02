import * as yup from "yup";

// NRC validation regex: XXXXXX/XX/X format where X is a number
const NRC_REGEX = /^\d{6}\/\d{2}\/\d{1}$/;

// Phone number validation: 10 digits
const PHONE_REGEX = /^\d{10}$/;

// Employee form validation schema
export const employeeFormSchema = yup.object().shape({
  name: yup
    .string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must not exceed 50 characters")
    .matches(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces"),

  cardId: yup
    .string()
    .required("RFID Card ID is required")
    .min(8, "Card ID must be at least 8 characters")
    .max(20, "Card ID must not exceed 20 characters")
    .matches(/^[a-zA-Z0-9]+$/, "Card ID can only contain letters and numbers"),

  nrc: yup
    .string()
    .required("NRC is required")
    .matches(
      NRC_REGEX,
      "NRC must be in format XXXXXX/XX/X (e.g., 123456/12/1)"
    ),

  gender: yup
    .string()
    .required("Gender is required")
    .oneOf(["Male", "Female"], "Please select a valid gender"),

  contact: yup
    .string()
    .required("Contact number is required")
    .matches(PHONE_REGEX, "Contact must be exactly 10 digits"),

  address: yup
    .string()
    .required("Address is required")
    .min(2, "Address must be at least 2 characters")
    .max(200, "Address must not exceed 200 characters"),

  role: yup.string().required("Role is required"),

  shift: yup.string().required("Shift is required"),

  location: yup.string().required("Location is required"),

  task: yup.string().required("Task is required"),
});

// Edit employee form validation schema (only contact and address)
export const editEmployeeSchema = yup.object().shape({
  contact: yup
    .string()
    .required("Contact number is required")
    .matches(PHONE_REGEX, "Contact must be exactly 10 digits"),

  address: yup
    .string()
    .required("Address is required")
    .min(2, "Address must be at least 2 characters")
    .max(200, "Address must not exceed 200 characters"),
});

// Assign task form validation schema
export const assignTaskSchema = yup.object().shape({
  zone: yup.string().required("Zone is required"),

  role: yup.string().required("Role is required"),

  shift: yup.string().required("Shift is required"),

  task: yup.string().required("Task is required"),
});

// Validation helper function
export const validateForm = async (schema, data) => {
  try {
    await schema.validate(data, { abortEarly: false });
    return { isValid: true, errors: {} };
  } catch (error) {
    const errors = {};
    error.inner.forEach((err) => {
      errors[err.path] = err.message;
    });
    return { isValid: false, errors };
  }
};

// Individual field validation helper
export const validateField = async (schema, fieldName, value) => {
  try {
    await schema.validateAt(fieldName, { [fieldName]: value });
    return { isValid: true, error: null };
  } catch (error) {
    return { isValid: false, error: error.message };
  }
};
