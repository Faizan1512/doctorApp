import React from "react";
import { Text, StyleSheet } from "react-native";
import SafeScreen from "../components/SafeScreen";
const CartScreen = () => {
  return (
    <SafeScreen>
      <Text style={styles.text}>CartScreen</Text>
    </SafeScreen>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  text: {
    color: "#FFFFFF",
    fontSize: 16,
  },
});
