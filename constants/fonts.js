/**
 * Font Configuration for Smart Farming App
 * This ensures consistent typography across all devices regardless of system font settings
 */

export const fonts = {
  // Font Family Names (these match the font files)
  family: {
    regular: "outf-r",
    medium: "outf-m",
    semiBold: "outf-sb",
    bold: "outf-b",
    extraBold: "outf-eb",
  },

  // Font Weights (for consistency)
  weight: {
    regular: "400",
    medium: "500",
    semiBold: "600",
    bold: "700",
    extraBold: "800",
  },

  // Predefined Text Styles
  text: {
    // Headings
    h1: {
      fontFamily: "outf-eb",
      fontSize: 32,
      fontWeight: "800",
      lineHeight: 40,
    },
    h2: {
      fontFamily: "outf-b",
      fontSize: 28,
      fontWeight: "700",
      lineHeight: 36,
    },
    h3: {
      fontFamily: "outf-b",
      fontSize: 24,
      fontWeight: "700",
      lineHeight: 32,
    },
    h4: {
      fontFamily: "outf-sb",
      fontSize: 20,
      fontWeight: "600",
      lineHeight: 28,
    },
    h5: {
      fontFamily: "outf-sb",
      fontSize: 18,
      fontWeight: "600",
      lineHeight: 24,
    },
    h6: {
      fontFamily: "outf-m",
      fontSize: 16,
      fontWeight: "500",
      lineHeight: 22,
    },

    // Body Text
    bodyLarge: {
      fontFamily: "outf-r",
      fontSize: 18,
      fontWeight: "400",
      lineHeight: 26,
    },
    bodyMedium: {
      fontFamily: "outf-r",
      fontSize: 16,
      fontWeight: "400",
      lineHeight: 24,
    },
    bodySmall: {
      fontFamily: "outf-r",
      fontSize: 14,
      fontWeight: "400",
      lineHeight: 20,
    },
    bodyXSmall: {
      fontFamily: "outf-r",
      fontSize: 12,
      fontWeight: "400",
      lineHeight: 16,
    },

    // Button Text
    buttonLarge: {
      fontFamily: "outf-sb",
      fontSize: 16,
      fontWeight: "600",
      lineHeight: 24,
    },
    buttonMedium: {
      fontFamily: "outf-sb",
      fontSize: 14,
      fontWeight: "600",
      lineHeight: 20,
    },
    buttonSmall: {
      fontFamily: "outf-m",
      fontSize: 12,
      fontWeight: "500",
      lineHeight: 16,
    },

    // Caption and Labels
    caption: {
      fontFamily: "outf-m",
      fontSize: 12,
      fontWeight: "500",
      lineHeight: 16,
    },
    label: {
      fontFamily: "outf-m",
      fontSize: 14,
      fontWeight: "500",
      lineHeight: 20,
    },

    // Special Text
    display: {
      fontFamily: "outf-eb",
      fontSize: 48,
      fontWeight: "800",
      lineHeight: 56,
    },
    title: {
      fontFamily: "outf-b",
      fontSize: 22,
      fontWeight: "700",
      lineHeight: 30,
    },
  },

  // Helper function to get font style
  getFontStyle: (variant, customProps = {}) => {
    const baseStyle = fonts.text[variant] || fonts.text.bodyMedium;
    return { ...baseStyle, ...customProps };
  },

  // Helper function to get font family by weight
  getFontFamily: (weight = "regular") => {
    const weightMap = {
      100: fonts.family.regular,
      200: fonts.family.regular,
      300: fonts.family.regular,
      400: fonts.family.regular,
      500: fonts.family.medium,
      600: fonts.family.semiBold,
      700: fonts.family.bold,
      800: fonts.family.extraBold,
      900: fonts.family.extraBold,
      normal: fonts.family.regular,
      bold: fonts.family.bold,
      regular: fonts.family.regular,
      medium: fonts.family.medium,
      semiBold: fonts.family.semiBold,
      extraBold: fonts.family.extraBold,
    };

    return weightMap[weight] || fonts.family.regular;
  },
};

export default fonts;
