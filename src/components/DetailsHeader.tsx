import React from "react";
import { Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { colors as color } from "../constants/theme";
const DetailsHeader: React.FC = () => {
  const navigation = useNavigation<NavigationProp<any>>();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.iconBox}
      >
        {/* <Ionicons name="arrow-back" size={15} color={color.white} /> */}
        <Text>icon</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.iconBox}>
        <Text>icon</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DetailsHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: Platform.OS === "ios" ? 60 : 20,
  },
  iconBox: {
    borderRadius: 15,
    borderWidth: 1,
    borderColor: color.white,
    height: 40,
    width: 40,
    alignItems: "center",
    justifyContent: "center",
  },
});
