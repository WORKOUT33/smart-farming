import { View, Text, StyleSheet, SafeAreaView } from "react-native";
import React from "react";
import theme from './../../../constants/theme';

const Irrigation = () => {
  return (
    <View>
      <Text style={styles.screenTitle}>Irrigation Overview</Text>
    </View>
  );
};


const styles = StyleSheet.create({
  screenTitle: {
    color: theme.textPrimary,
    textAlign: 'center',
    fontFamily: 'outf-sb'
  }
})

export default Irrigation;


