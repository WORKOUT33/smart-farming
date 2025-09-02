import { StyleSheet } from "react-native";
import theme from "./theme";

/**
 * Global Styles for Smart Farming App
 * These styles ensure consistent appearance across all devices
 */

export const globalStyles = StyleSheet.create({
  // Global Text Overrides
  text: {
    fontFamily: theme.fontFamily.regular,
    color: theme.textPrimary,
  },

  // Global Container Styles
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },

  // Global Card Styles
  card: {
    backgroundColor: theme.white,
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },

  // Global Button Styles
  button: {
    backgroundColor: theme.primary,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    ...theme.text.buttonMedium,
    color: theme.white,
    textAlign: "center",
  },

  // Global Input Styles
  input: {
    borderWidth: 1,
    borderColor: theme.textSecondary,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    fontFamily: theme.fontFamily.regular,
    color: theme.textPrimary,
    backgroundColor: theme.white,
  },

  // Global Section Styles
  section: {
    marginVertical: 16,
    paddingHorizontal: 16,
  },

  sectionTitle: {
    ...theme.text.h5,
    marginBottom: 12,
    color: theme.textPrimary,
  },

  // Global List Styles
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
    backgroundColor: theme.white,
  },

  // Global Status Styles
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  statusPresent: {
    backgroundColor: "#E8F5E8",
    borderWidth: 1,
    borderColor: "#C6E6C6",
  },

  statusAbsent: {
    backgroundColor: "#FEE2E2",
    borderWidth: 1,
    borderColor: "#FECACA",
  },

  // Global Spacing
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  // Global Border Radius
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
  },

  // Global Shadows
  shadow: {
    small: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    medium: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 3,
    },
    large: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 5,
    },
  },
});

export default globalStyles;
