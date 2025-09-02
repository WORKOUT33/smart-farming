import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "../constants/theme";

/**
 * Renders a single row in the info section.
 * @param {{label: string, value: string}} props
 */
const InfoRow = ({ label, value }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

/**
 * A card component for displaying a section of information with a title and key-value pairs.
 * @param {object} props - Component props.
 * @param {string} props.title - The title of the section.
 * @param {Array<{label: string, value: string}>} props.data - The key-value data to display.
 * @param {function} [props.onSeeMore] - Optional function to handle "see more" press.
 */
const InfoSection = ({ title, data, onSeeMore }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {data.map((item) => (
        <InfoRow key={item.label} label={item.label} value={item.value} />
      ))}
      {onSeeMore && (
        <TouchableOpacity style={styles.seeMoreButton} onPress={onSeeMore}>
          <Text style={styles.seeMoreText}>see more</Text>
          <Ionicons name="arrow-forward" size={16} color={theme.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.cardBackground,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.textPrimary,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: theme.textSecondary,
  },
  infoValue: {
    fontSize: 14,
    color: theme.textPrimary,
    fontWeight: "500",
    textAlign: "right",
  },
  seeMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
  },
  seeMoreText: {
    fontSize: 14,
    color: theme.primary,
    fontWeight: "500",
    marginRight: 4,
  },
});

export default InfoSection;
