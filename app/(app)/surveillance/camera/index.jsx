import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import React, { useContext } from "react";
import { useRouter } from "expo-router";
import { AppContext } from "../../../../context/AppContext";
import theme from "../../../../constants/theme";

const CamerasList = () => {
  const { surveillance } = useContext(AppContext);
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cameras</Text>
      <FlatList
        data={surveillance}
        keyExtractor={(item) => item.deviceId}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`surveillance/cameras/${item.deviceId}`)}
          >
            <Image
              source={{ uri: item.imageSnapShotUrl }}
              style={styles.thumb}
            />
            <View style={styles.info}>
              <Text style={styles.name}>{item.location.cameraName}</Text>
              <Text>{item.cameraStatus.online ? "Online" : "Offline"}</Text>
            </View>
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
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: theme.cardBackground,
    borderRadius: 9,
    marginBottom: 12,
  },
  thumb: {
    width: 64,
    height: 64,
    marginRight: 12,
    borderRadius: 4,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    color: theme.textPrimary,
  },
});

export default CamerasList;
