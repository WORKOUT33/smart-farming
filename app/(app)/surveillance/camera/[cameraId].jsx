import { View, Text, StyleSheet, Button } from "react-native";
import React, { useContext } from "react";
import { useSearchParams } from "expo-router";
import { AppContext } from "../../../../context/AppContext";
import theme from "../../../../constants/theme";

const CameraDetail = () => {
  const { surveillance } = useContext(AppContext);
  const { cameraId } = useSearchParams();
  const cam = surveillance.find((c) => c.deviceId === cameraId);

  if (!cam) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ fontSize: 24, fontWeight: "bold", textAlign: "center" }}>
          Camera not found
        </Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <Text style={styles.heasder}>{cam.location.cameraName}</Text>
      <Image source={{ uri: cam.imageSnapShotUrl }} style={styles.image} />
      <View>
        <Button
          title={
            cam.cameraStatus.recording ? "Stop Recording" : "Start Recording"
          }
          color={theme.primary}
          onPress={() => {
            /* toggle logic */
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    padding: 16,
  },
  heasder: {
    width: "100%",
    height: 200,
    borderRadius: 9,
  },
  controls: {
    marginTop: 16,
  },
});

export default CameraDetail;
