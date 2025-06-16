import { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";
import { AppContext } from "../../../../context/AppContext";
import { Ionicons } from "@expo/vector-icons";
import theme from "../../../../constants/theme";

export const options = {
  headerShown: false,
};

const CameraList = () => {
  const { surveillance } = useContext(AppContext);
  const router = useRouter();

  const goBack = () => router.back();
  const goToDetails = (id) => router.push(`/surveillance/camera/${id}`);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => goToDetails(item.deviceId)}
    >
      <Image source={{ uri: item.imageSnapShotUrl }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={styles.cameraName}>{item.location.cameraName}</Text>
        <Text
          style={[
            styles.status,
            { color: item.cameraStatus.online ? theme.accent : theme.alert },
          ]}
        >
          {item.cameraStatus.online ? "Online" : "Offline"}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={theme.primary} barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={goBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>All Cameras</Text>
        <Ionicons
          name="videocam"
          size={22}
          color="#fff"
          style={styles.headerIcon}
        />
      </View>

      {/* Card List Container */}
      <View style={styles.listContainer}>
        <FlatList
          data={surveillance}
          keyExtractor={(item) => item.deviceId}
          renderItem={renderItem}
          contentContainerStyle={styles.cardList}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

export default CameraList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.primary,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: theme.primary,
  },
  backButton: {
    marginRight: 10,
    padding: 4,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
  headerIcon: {
    marginLeft: 6,
  },
  listContainer: {
    flex: 1,
    backgroundColor: theme.background,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 12,
    paddingHorizontal: 14,
    elevation: 5,
  },
  cardList: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: theme.cardBackground,
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 14,
    elevation: 2,
  },
  cardImage: {
    width: "100%",
    height: 160,
  },
  cardContent: {
    padding: 10,
  },
  cameraName: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.textPrimary,
  },
  status: {
    fontSize: 13,
    marginTop: 4,
  },
});
