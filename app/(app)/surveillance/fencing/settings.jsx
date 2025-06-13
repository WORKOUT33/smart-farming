import { View, Text, ScrollView, StyleSheet, Switch } from "react-native";
import theme from "../../../../constants/theme";

const FenceSettings = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Fence Configuration</Text>
      <View style={styles.settingRow}>
        <Text>Enable Alerts</Text>
        <Switch value={true} />
      </View>
      <View style={styles.settingRow}>
        <Text>Power Monitoring</Text>
        <Switch value={true} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: theme.background,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: theme.textPrimary,
    marginBottom: 12,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: theme.cardBackground,
    borderRadius: 9,
    marginVertical: 8,
  },
});

export default FenceSettings;
