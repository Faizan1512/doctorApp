import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors } from "../constants/theme";
import { menu,  } from "../assets/images";

const Header: React.FC = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.iconWrapper}>
        <Image source={menu} style={styles.icon} />
      </TouchableOpacity> 
      <View style={styles.centerContent}>
        <Text style={styles.title}>Icons</Text>
        <Text style={styles.subtitle}>Bahia Blanca</Text>
      </View>
      <TouchableOpacity style={styles.iconWrapper}>
        <Image source={menu} style={styles.profileIcon} />
      </TouchableOpacity>
    </View>
  );
};

export default Header;
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
  },

  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  icon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },

  profileIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },

  centerContent: {
    alignItems: "center",
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.black,
  },

  subtitle: {
    fontSize: 12,
    color: colors.primaryColor,
    marginTop: 2,
  },
});
