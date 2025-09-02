import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "../constants/theme";

/**
 * A header component for the profile screen, displaying avatar, name, and role.
 * @param {object} props - Component props.
 * @param {string} props.name - The employee's name.
 * @param {string} props.role - The employee's role.
 * @param {string} props.shift - The employee's shift.
 * @param {string} props.task - The employee's current task.
 * @param {string} props.location - The employee's current location.
 * @param {string} props.image - The employee's profile image URI.
 */
const ProfileHeader = ({ name, role, shift, task, location, image }) => {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        {image ? (
          <Image source={{ uri: image }} style={styles.avatarImage} />
        ) : (
          <Ionicons name="person" size={48} color={theme.white} />
        )}
      </View>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.role}>{role}</Text>
      <Text style={styles.details}>Shift - {shift}</Text>
      <Text style={styles.details}>Current Task - {task}</Text>
      <Text style={styles.details}>Location - {location}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.cardBackground,
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: 40,
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    color: theme.textPrimary,
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
    color: theme.textSecondary,
    marginBottom: 8,
  },
  details: {
    fontSize: 14,
    color: theme.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
});

export default ProfileHeader;
