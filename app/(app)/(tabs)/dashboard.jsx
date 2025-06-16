import { View, Text, StyleSheet } from "react-native";
import React from "react";

const Dashboard = () => {
  return (
    <View style={styles.container}>
      <Text>Dashboard</Text>
    </View>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // marginTop: 30,
  },
});
