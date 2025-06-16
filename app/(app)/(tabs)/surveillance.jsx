import { useContext } from "react";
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
import { useRef } from "react";

const Surveillance = () => {
  const { surveillance, smartFence, equipment, alerts } =
    useContext(AppContext);
  const router = useRouter();

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const handleCameraPress = (id) => router.push(`/surveillance/camera/${id}`);
  const handleFencePress = (id) => router.push(`/surveillance/fence/${id}`);
  const handleEquipmentPress = (id) =>
    router.push(`/surveillance/equipment/${id}`);

  Animated.timing(fadeAnim, {
    toValue: 1,
    duration: 600,
    useNativeDriver: true,
  }).start();

  const renderCameraItem = ({ item: cam }) => (
    <TouchableOpacity
      key={cam.deviceId}
      onPress={() => handleCameraPress(cam.deviceId)}
      style={styles.cameraCard}
    >
      <Image source={{ uri: cam.imageSnapShotUrl }} style={styles.snapshot} />
      <Text style={styles.title} numberOfLines={1}>
        {cam.location.cameraName}
      </Text>
      <Text
        style={[
          styles.status,
          { color: cam.cameraStatus.online ? theme.accent : theme.alert },
        ]}
      >
        {cam.cameraStatus.online ? "Online" : "Offline"}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={styles.sectionTitle}>Live Cameras</Text>
      <FlatList
        data={surveillance}
        renderItem={renderCameraItem}
        keyExtractor={(item) => item.deviceId}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 6 }}
      />

      <Text style={styles.sectionTitle}>Smart Fence</Text>
      {smartFence.map((fence) => (
        <TouchableOpacity
          key={fence.deviceId}
          onPress={() => handleFencePress(fence.deviceId)}
          style={styles.card}
        >
          <View style={styles.cardIconWrapper}>
            <MaterialCommunityIcons
              name="fence"
              size={20}
              color={theme.accent}
            />
          </View>
          <View style={styles.cardTextWrapper}>
            <Text style={styles.title}>{fence.location.fenceSection}</Text>
            <Text
              style={{
                color:
                  fence.detection.intrusionDetected ||
                  fence.fenceStatus.integrity !== "intact"
                    ? theme.alert
                    : theme.textSecondary,
              }}
            >
              {fence.detection.intrusionDetected
                ? "Intrusion detected"
                : "Secure"}
            </Text>
          </View>
        </TouchableOpacity>
      ))}

      <Text style={styles.sectionTitle}>Equipment Location</Text>
      {equipment.map((eq) => (
        <TouchableOpacity
          key={eq.equipmentId}
          onPress={() => handleEquipmentPress(eq.equipmentId)}
          style={styles.card}
        >
          <View style={styles.cardIconWrapper}>
            <FontAwesome5 name="tractor" size={18} color={theme.accent} />
          </View>
          <View style={styles.cardTextWrapper}>
            <Text style={styles.title}>{eq.equipementName}</Text>
            <Text
              style={{
                color: eq.goefencing.insideWorkArea
                  ? theme.accent
                  : theme.alert,
              }}
            >
              {eq.goefencing.insideWorkArea
                ? "Inside work area"
                : "Outside zone"}
            </Text>
          </View>
        </TouchableOpacity>
      ))}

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
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 6,
    color: theme.textPrimary,
  },
  card: {
    backgroundColor: theme.cardBackground,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },
  cameraCard: {
    backgroundColor: theme.cardBackground,
    borderRadius: 10,
    padding: 8,
    marginRight: 10,
    width: 160,
    alignItems: "center",
  },

  cardTextWrapper: {
    flex: 1,
    marginLeft: 10,
  },
  cardIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.textPrimary,
    marginTop: 4,
  },
  status: {
    fontSize: 12,
    marginTop: 2,
  },
  snapshot: {
    width: "100%",
    height: 80,
    borderRadius: 6,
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
