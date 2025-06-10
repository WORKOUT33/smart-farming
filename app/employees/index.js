import { View, Text } from "react-native";

const Index = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.txt}>Index</Text>
    </View>
  );
};

const styles = {
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  txt: {
    fontSize: 20,
    color: "#333",
    fontWeight: "bold",
    textAlign: "center",
    margin: 10,
  },
};

export default Index;
