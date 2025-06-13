import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { useContext } from "react";
import { AppContext } from "../../../../context/AppContext";
import theme from "../../../../constants/theme";

const FenceOverview = () => {
  const { smartFence } = useContext(AppContext);
  return (
    <View>
      <Text style={styles.title}>Fence Integrity Overview</Text>
      <FlatList
        data={smartFence}
        keyExtractor={(item) => item.deviceId}
        renderItem={({ item }) => {
          const alert =
            item.detection.intrusionDetected || item.detection.cutDetected;

          return (
            <TouchableOpacity
              style={[styles.card, alert && { borderColor: theme.alert }]}
            >
              <Text style={styles.name}>{item.location.fenceSection}</Text>
              <Text>Status: {item.fenceStatus.integrity}</Text>
              {alert && <Text>⚠️ Breach detected!</Text>}
            </TouchableOpacity>
          );
        }}
      />
    </View>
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
  card: {
    padding: 16,
    backgroundColor: theme.cardBackground,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: theme.background,
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    color: theme.textPrimary,
  },
  alert: {
    color: theme.alert,
    marginTop: 4,
  },
});

export default FenceOverview;
