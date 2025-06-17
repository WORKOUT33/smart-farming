import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
} from "react-native";
import React, { useContext, useEffect, useRef, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AppContext } from "../../../../context/AppContext";
import { Video, VideoFullscreenUpdate } from "expo-av";
import theme from "../../../../constants/theme";
import { Ionicons } from "@expo/vector-icons";
import * as ScreenOrientation from "expo-screen-orientation";

const CameraDetail = () => {
  const { cameraId } = useLocalSearchParams();
  const router = useRouter();
  const { getCameraById } = useContext(AppContext);

  const camera = getCameraById(cameraId);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const videoRef = useRef(null);

  const handleFullscreenUpdate = async (event) => {
    const { fullscreenUpdate } = event;

    if (fullscreenUpdate === VideoFullscreenUpdate.PLAYER_WILL_PRESENT) {
      await ScreenOrientation.lockAsync(
        ScreenOrientation.OrientationLock.LANDSCAPE
      );
    } else if (fullscreenUpdate === VideoFullscreenUpdate.PLAYER_DID_DISMISS) {
      await ScreenOrientation.lockAsync(
        ScreenOrientation.OrientationLock.PORTRAIT_UP
      );
    }
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);

  if (!camera) {
    return (
      <View style={styles.centered}>
        <Text>Camera not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{camera.cameraName || "Camera"}</Text>
      </View>

      <View
        style={[styles.videoContainer, isFullScreen && styles.fullScreenVideo]}
      >
        {camera.videoUrl ? (
          <>
            <Video
              ref={videoRef}
              source={{ uri: camera.videoUrl }}
              style={isFullScreen ? styles.fullVideo : styles.video}
              resizeMode="cover"
              useNativeControls
              shouldPlay
              isLooping
              onFullscreenUpdate={handleFullscreenUpdate}
            />
            <View style={styles.overlayTop}>
              <Text style={styles.liveBadge}>
                {camera.cameraStatus.online ? "LIVE" : "OFFLINE"}
              </Text>
              <Text style={styles.latency}>
                {currentTime.toLocaleTimeString()}
              </Text>
            </View>
          </>
        ) : (
          <Image
            source={{ uri: camera.imageSnapShotUrl }}
            style={styles.video}
          />
        )}
      </View>

      {!isFullScreen && (
        <View style={styles.details}>
          <Text style={styles.detailLabel}>Status:</Text>
          <Text style={styles.detailText}>
            {camera.cameraStatus.online ? "Online" : "Offline"}
          </Text>
          <Text style={styles.detailLabel}>Recording:</Text>
          <Text style={styles.detailText}>
            {camera.cameraStatus.recording ? "Yes" : "No"}
          </Text>
        </View>
      )}
    </View>
  );
};

export default CameraDetail;

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    backgroundColor: theme.primary,
    paddingTop: 40,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  backBtn: {
    marginRight: 12,
  },
  headerTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  videoContainer: {
    marginTop: 10,
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
    backgroundColor: "#000",
  },
  video: {
    width: "100%",
    height: 220,
  },
  fullScreenVideo: {
    position: "absolute",
    top: 0,
    left: 0,
    height,
    width,
    zIndex: 10,
    backgroundColor: "#000",
  },
  fullVideo: {
    width: "100%",
    aspectRatio: 16 / 9,
  },
  overlayTop: {
    position: "absolute",
    top: 10,
    left: 10,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#00000080",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  liveBadge: {
    backgroundColor: "red",
    color: "#fff",
    paddingHorizontal: 6,
    borderRadius: 5,
    fontSize: 12,
    fontWeight: "bold",
  },
  latency: {
    color: "#fff",
    fontSize: 12,
    marginLeft: 8,
  },
  details: {
    margin: 16,
    borderTopWidth: 1,
    borderColor: "#ccc",
    paddingTop: 10,
  },
  detailLabel: {
    fontWeight: "bold",
    marginBottom: 4,
    color: "#555",
  },
  detailText: {
    marginBottom: 12,
    fontSize: 16,
    color: "#333",
  },
});
