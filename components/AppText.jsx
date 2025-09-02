import React from "react";
import { Text as RNText } from "react-native";
import theme from "../constants/theme";

/**
 * AppText Component
 *
 * This component automatically applies the Outfit font family to ensure
 * consistent typography across all devices, regardless of system font settings.
 *
 * Usage:
 * <AppText>Regular text</AppText>
 * <AppText variant="h1">Heading 1</AppText>
 * <AppText variant="bodyMedium" color="primary">Styled text</AppText>
 * <AppText fontFamily="bold" fontSize={18}>Custom text</AppText>
 */

const AppText = ({
  children,
  variant,
  fontFamily,
  fontSize,
  fontWeight,
  color,
  style,
  ...props
}) => {
  // Get base font style based on variant
  let baseStyle = {};

  if (variant && theme.text[variant]) {
    baseStyle = { ...theme.text[variant] };
  } else {
    // Default to bodyMedium if no variant specified
    baseStyle = { ...theme.text.bodyMedium };
  }

  // Override with custom props
  const customStyle = {};

  if (fontFamily) {
    customStyle.fontFamily =
      theme.fontFamily[fontFamily] || theme.fontFamily.regular;
  }

  if (fontSize) {
    customStyle.fontSize = fontSize;
  }

  if (fontWeight) {
    customStyle.fontFamily = theme.getFontFamily(fontWeight);
  }

  if (color) {
    customStyle.color = theme[color] || color;
  }

  // Combine styles: base style + custom props + user style
  const finalStyle = [baseStyle, customStyle, style];

  return (
    <RNText style={finalStyle} {...props}>
      {children}
    </RNText>
  );
};

export default AppText;
