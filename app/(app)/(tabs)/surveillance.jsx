// Redesigned Surveillance screen with horizontally scrollable card sections
import { useContext, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Animated,
} from "react-native";
import { AppContext } from "../../../context/AppContext";
import { useRouter } from "expo-router";
import theme from "../../../constants/theme";
import {
  FontAwesome5,
  MaterialCommunityIcons,
  Entypo,
} from "@expo/vector-icons";

const Surveillance = () => {
  const { surveillance, smartFence, equipment, alerts } =
    useContext(AppContext);
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  Animated.timing(fadeAnim, {
    toValue: 1,
    duration: 600,
    useNativeDriver: true,
  }).start();

  const SectionHeader = ({ title, onPress }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <TouchableOpacity onPress={onPress}>
        <Text style={styles.viewAll}>View All</Text>
      </TouchableOpacity>
    </View>
  );

  const renderCameraCard = ({ item }) => (
    <TouchableOpacity
      onPress={() => router.push(`/surveillance/camera/${item.deviceId}`)}
      style={styles.cameraCard}
    >
      <Image source={{ uri: item.imageSnapShotUrl }} style={styles.snapshot} />
      <Text style={styles.title} numberOfLines={1}>
        {item.location.cameraName}
      </Text>
      <Text
        style={[
          styles.status,
          {
            color: item.cameraStatus.online ? theme.accent : theme.alert,
          },
        ]}
      >
        {item.cameraStatus.online ? "Online" : "Offline"}
      </Text>
    </TouchableOpacity>
  );

  const renderFenceCard = ({ item }) => (
    <TouchableOpacity
      onPress={() => router.push(`/surveillance/fence/${item.deviceId}`)}
      style={styles.deviceCard}
    >
      <MaterialCommunityIcons name="fence" size={24} color={theme.accent} />
      <Text style={styles.title}>{item.location.fenceSection}</Text>
      <Text
        style={{
          color:
            item.detection.intrusionDetected ||
            item.fenceStatus.integrity !== "intact"
              ? theme.alert
              : theme.textSecondary,
          fontSize: 12,
        }}
      >
        {item.detection.intrusionDetected ? "Intrusion detected" : "Secure"}
      </Text>
    </TouchableOpacity>
  );

  const renderEquipmentCard = ({ item }) => (
    <TouchableOpacity
      onPress={() => router.push(`/surveillance/equipment/${item.equipmentId}`)}
      style={styles.deviceCard}
    >
      <FontAwesome5 name="tractor" size={18} color={theme.accent} />
      <Text style={styles.title}>{item.equipementName}</Text>
      <Text
        style={{
          color: item.goefencing.insideWorkArea ? theme.accent : theme.alert,
          fontSize: 12,
        }}
      >
        {item.goefencing.insideWorkArea ? "Inside work area" : "Outside zone"}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <SectionHeader
        title="Live Cameras"
        onPress={() => router.push("/surveillance/camera/list")}
      />
      <FlatList
        data={surveillance}
        renderItem={renderCameraCard}
        horizontal
        keyExtractor={(item) => item.deviceId}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
      />

      <SectionHeader
        title="Smart Fence"
        onPress={() => router.push("/surveillance/fence/list")}
      />
      <FlatList
        data={smartFence}
        renderItem={renderFenceCard}
        horizontal
        keyExtractor={(item) => item.deviceId}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
      />

      <SectionHeader
        title="Equipment Location"
        onPress={() => router.push("/surveillance/equipment/list")}
      />
      <FlatList
        data={equipment}
        renderItem={renderEquipmentCard}
        horizontal
        keyExtractor={(item) => item.equipmentId}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
      />

      <Text style={styles.sectionTitle}>Alerts</Text>
      {alerts
        .filter((a) =>
          ["fence intrusion", "equipment out of zone"].includes(a.type)
        )
        .map((alert, idx) => (
          <Animated.View
            key={idx}
            style={[
              styles.alertCard,
              {
                opacity: fadeAnim,
                borderLeftColor:
                  alert.severity === "critical" ? theme.alert : theme.warning,
              },
            ]}
          >
            <View style={styles.alertBadge}>
              {alert.severity === "critical" ? (
                <Entypo name="warning" size={16} color={theme.alert} />
              ) : (
                <Entypo
                  name="info-with-circle"
                  size={16}
                  color={theme.warning}
                />
              )}
            </View>
            <Text style={styles.alertText}>{alert.message}</Text>
          </Animated.View>
        ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.background,
    flex: 1,
    paddingHorizontal: 10,
    marginTop: 30,
  },
  contentContainer: {
    paddingBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.textPrimary,
  },
  viewAll: {
    color: theme.info,
    fontWeight: "500",
    fontSize: 14,
  },
  horizontalList: {
    paddingVertical: 8,
  },
  cameraCard: {
    backgroundColor: theme.cardBackground,
    borderRadius: 10,
    padding: 10,
    marginRight: 10,
    width: 160,
    alignItems: "center",
  },
  snapshot: {
    width: "100%",
    height: 80,
    borderRadius: 6,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.textPrimary,
    marginTop: 4,
    textAlign: "center",
  },
  status: {
    fontSize: 12,
    marginTop: 2,
  },
  deviceCard: {
    backgroundColor: theme.cardBackground,
    borderRadius: 10,
    padding: 10,
    marginRight: 10,
    width: 140,
    alignItems: "center",
  },
  alertCard: {
    backgroundColor: theme.cardBackground,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderLeftWidth: 4,
    borderRadius: 8,
    marginBottom: 6,
    flexDirection: "row",
    alignItems: "center",
  },
  alertText: {
    fontWeight: "600",
    color: theme.textPrimary,
    fontSize: 13,
    marginLeft: 8,
    flex: 1,
  },
  alertBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.surface,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Surveillance;
