import fonts from "./fonts.js";

// | Purpose             | Color (Hex)             | Description                      |
// | ------------------- | ----------------------- | -------------------------------- |
// | **Primary**         | `#2E7D32` (Green 800)   | For buttons, headers, icons      |
// | **Accent**          | `#81C784` (Light Green) | Success statuses, highlights     |
// | **Alert (Error)**   | `#D32F2F` (Red 700)     | For fence or surveillance alerts |
// | **Warning**         | `#F9A825` (Amber 800)   | Sensor warnings, dry soil zones  |
// | **Background**      | `#F1F8E9` (Lime 50)     | Soft, plant-friendly UI base     |
// | **Card Background** | `#FFFFFF`               | Clean sections with shadow       |
// | **Text Primary**    | `#263238` (Blue Grey)   | Dark, readable text              |
// | **Text Secondary**  | `#607D8B` (Blue Grey)   | Labels, secondary info           |
// | **Info / Neutral**  | `#0288D1` (Blue 600)    | Info to indicate device/status   |

export default {
  // Colors
  primary: "#2E7D32",
  secondary: "#607D8B", // Added for dashboard button consistency
  accent: "#81C784",
  success: "#4CAF50", // Added for success states (card assigned, etc.)
  alert: "#D32F2F",
  warning: "#F9A825",
  background: "#F1F8E9",
  cardBackground: "#FFFFFF",
  textPrimary: "#263238",
  textSecondary: "#607D8B",
  info: "#0288D1",
  white: "#FFFFFF",

  // Typography - Fonts
  fonts: fonts,

  // Typography - Quick Access
  fontFamily: {
    regular: fonts.family.regular,
    medium: fonts.family.medium,
    semiBold: fonts.family.semiBold,
    bold: fonts.family.bold,
    extraBold: fonts.family.extraBold,
  },

  // Typography - Text Styles
  text: fonts.text,

  // Typography - Helper Functions
  getFontStyle: fonts.getFontStyle,
  getFontFamily: fonts.getFontFamily,
};
