import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import theme from "../../../../constants/theme";
import { useContext } from "react";
import { AppContext } from "../../../../context/AppContext";

const EquipmentList = () => {
  const { equipment } = useContext(AppContext);

  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text>Equipment Tracker</Text>
      <FlatList
        data={equipment}
        keyExtractor={(item) => item.equipmentId}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push(`surveillance/equipment/${item.equipmentId}`)
            }
          >
            <Text style={styles.name}>{item.equipmentName}</Text>
            <Text style={styles.status}>
              {item.goefencing.insideWorkArea
                ? "🟢 Inside zone"
                : "🔴 Outside zone"}
            </Text>
          </TouchableOpacity>
        )}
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
    backgroundColor: theme.cardBackground,
    padding: 16,
    marginBottom: 12,
    borderRadius: 9,
    shadowColor: theme.textSecondary,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  name: {
    fontSize: 18,
    color: theme.textPrimary,
  },
  status: {
    fontSize: 14,
    color: theme.textSecondary,
    marginTop: 4,
  },
});

export default EquipmentList;
