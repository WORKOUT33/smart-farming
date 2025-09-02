import { View, Text, StyleSheet } from "react-native";
import React, { useContext } from "react";

import { useLocalSearchParams } from "expo-router";
import { AppContext } from "../../../../context/AppContext";
import theme from "../../../../constants/theme";
import MapView, { Marker } from "react-native-maps";

const EquipmentDetail = () => {
  const { equipment } = useContext(AppContext);
  const { equipmentId } = useLocalSearchParams();
  const item = equipment.find((item) => item.id === equipmentId);

  if (!item) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ fontSize: 24, fontWeight: "bold", textAlign: "center" }}>
          Equipment not found
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{item.equipmentName}</Text>
      <MapView
        style={styles.map}
        region={{
          latitude: item.location.coordinates.lat,
          longitude: item.location.coordinates.lng,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker
          coordinate={item.location.coordinates}
          title={item.equipmentName}
        />
      </MapView>
      <View style={styles.info}>
        <Text>Speed {item.lacation.speed} km/h</Text>
        <Text>Geofence {item.geofencing.currentGeofence}</Text>
        <Text>
          Status: {item.geofencing.insideWorkArea ? "Inside" : "Outside"}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: theme.textPrimary,
    margin: 16,
  },
  map: {
    flex: 1,
    marginHorizontal: 16,
    borderRadius: 9,
  },
  info: {
    padding: 16,
    backgroundColor: theme.cardBackground,
    borderRadius: 8,
  },
});

export default EquipmentDetail;
