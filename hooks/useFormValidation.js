import { useState, useCallback } from "react";
import { validateForm, validateField } from "../utils/validation";

export const useFormValidation = (schema) => {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Validate entire form
  const validateFormData = useCallback(
    async (formData) => {
      const result = await validateForm(schema, formData);
      setErrors(result.errors);

      // Mark all fields as touched when form validation fails
      if (!result.isValid) {
        const touchedFields = {};
        Object.keys(result.errors).forEach((key) => {
          touchedFields[key] = true;
        });
        setTouched((prev) => ({ ...prev, ...touchedFields }));
      }

      return result.isValid;
    },
    [schema]
  );

  // Validate single field
  const validateSingleField = useCallback(
    async (fieldName, value) => {
      const result = await validateField(schema, fieldName, value);

      setErrors((prev) => ({
        ...prev,
        [fieldName]: result.isValid ? null : result.error,
      }));

      return result.isValid;
    },
    [schema]
  );

  // Handle field blur (mark as touched and validate)
  const handleFieldBlur = useCallback(
    async (fieldName, value) => {
      setTouched((prev) => ({
        ...prev,
        [fieldName]: true,
      }));

      await validateSingleField(fieldName, value);
    },
    [validateSingleField]
  );

  // Handle field change (validate if already touched)
  const handleFieldChange = useCallback(
    async (fieldName, value) => {
      if (touched[fieldName]) {
        await validateSingleField(fieldName, value);
      }
    },
    [touched, validateSingleField]
  );

  // Clear all errors
  const clearErrors = useCallback(() => {
    setErrors({});
    setTouched({});
  }, []);

  // Clear specific field error
  const clearFieldError = useCallback((fieldName) => {
    setErrors((prev) => ({
      ...prev,
      [fieldName]: null,
    }));
  }, []);

  // Check if form has any errors
  const hasErrors = Object.keys(errors).some((key) => errors[key]);

  // Check if specific field has error
  const getFieldError = (fieldName) => errors[fieldName] || null;

  // Check if field has been touched
  const isFieldTouched = (fieldName) => touched[fieldName] || false;

  return {
    errors,
    touched,
    hasErrors,
    getFieldError,
    isFieldTouched,
    validateFormData,
    validateSingleField,
    handleFieldBlur,
    handleFieldChange,
    clearErrors,
    clearFieldError,
  };
};
