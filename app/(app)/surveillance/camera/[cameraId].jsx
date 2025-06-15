import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  Button,
} from "react-native";
import React, { useContext } from "react";
import { useLocalSearchParams } from "expo-router";
import { AppContext } from "../../../../context/AppContext";
import theme from "../../../../constants/theme";

const CameraDetail = () => {
  const { surveillance } = useContext(AppContext);
  const { cameraId } = useLocalSearchParams();
  const camera = surveillance.find((cam) => cam.deviceId === cameraId);
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{camera.location.cameraName}</Text>
      <Image
        source={{ uri: camera.imageSnapShotUrl }}
        style={styles.snapshot}
      />
      <View style={styles.statusRow}>
        <Text>Status: </Text>
        <Text
          style={{
            color: camera.cameraStatus.online ? theme.accent : theme.alert,
          }}
        >
          {camera.cameraStatus.online ? "Online" : "Offline"}
        </Text>
      </View>
      <View>
        <Text>Recording: {camera.cameraStatus.recording ? "Yes" : "No"}</Text>
        <Text>
          Motion Detection: {camera.cameraStatus.motionDetection ? "Yes" : "No"}
        </Text>
        <Text>
          Audio Recording: {camera.cameraStatus.audioRecording ? "Yes" : "No"}
        </Text>
      </View>
      <Button
        title="View Live Video"
        color={theme.primary}
        onPress={() => {
          /* insert video viewer logic */
        }}
      />
    </ScrollView>
  );
};

export default CameraDetail;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background, padding: 16 },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: theme.textPrimary,
    marginBottom: 12,
  },
  snapshot: { width: "100%", height: 200, borderRadius: 8, marginBottom: 16 },
  statusRow: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
});
