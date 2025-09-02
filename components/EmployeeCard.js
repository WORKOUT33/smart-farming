import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import theme from "../constants/theme";

/**
 * A card component to display a summary of employee information.
 * Pressing the card navigates to the employee's detailed profile.
 * @param {object} props - Component props.
 * @param {object} props.employee - The employee data to display.
 */
const EmployeeCard = ({ employee }) => {
  const router = useRouter();

  // Data structure from the design for clarity
  const {
    id,
    name,
    role,
    task,
    location,
    lastCheckIn = "08:00",
    shift,
    image,
  } = employee;

  // Navigate to the specific employee's profile page
  const handlePress = () => {
    router.push(`/employees/${id}`);
  };

  return (
    <TouchableOpacity onPress={handlePress} style={styles.card}>
      <View style={styles.mainContent}>
        {/* Avatar */}
        <View style={styles.avatar}>
          {image ? (
            <Image source={{ uri: image }} style={styles.avatarImage} />
          ) : (
            <Ionicons name="person" size={24} color="#FFFFFF" />
          )}
        </View>

        {/* Employee Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.role}>{role}</Text>
          <Text style={styles.details}>Task: {task}</Text>
          <Text style={styles.details}>Location: {location}</Text>
        </View>
      </View>

      {/* Right side content */}
      <View style={styles.rightContent}>
        <Text style={styles.details}>Last Check-in: {lastCheckIn}</Text>
        <Text style={styles.details}>Shift: {shift}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.cardBackground, // from theme.js
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // Shadow properties from the design system
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mainContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.primary, // from theme.js
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: 24,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "600", // semibold
    color: theme.textPrimary, // from theme.js
    marginBottom: 2,
  },
  role: {
    fontSize: 14,
    color: theme.textSecondary, // from theme.js
    marginBottom: 4,
  },
  details: {
    fontSize: 12,
    color: theme.textSecondary,
    lineHeight: 16,
  },
  rightContent: {
    alignItems: "flex-end",
  },
});

export default EmployeeCard;
