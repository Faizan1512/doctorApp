import React from "react";
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors } from "../constants/theme";
import { logo } from "../assets/images";

interface ButtonProps {
  image: ImageSourcePropType;
}

const Button: React.FC<ButtonProps> = ({ image }) => {
  return (
    <TouchableOpacity
      style={{
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowOffset: { height: 0.2, width: 0.2 },
        elevation: 1,
        padding: 12,
        borderRadius: 20,
        backgroundColor: colors.white,
        height: 60,
        width: 60,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Image
        source={image}
        style={{
          width: 35,
          height: 35,
        }}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );
};

const Button2: React.FC = () => {
  return (
    <TouchableOpacity
      style={{
        borderRadius: 20,
        backgroundColor: colors.secondaryColor,
        height: 60,
        width: 60,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text style={{ color: colors.white, fontSize: 14 }}>See all</Text>
    </TouchableOpacity>
  );
};

const Category: React.FC = () => {
  return (
    <View style={{ marginTop: 25 }}>
      <Text style={styles.title}>Medical Specialist</Text>

      <View
        style={{
          alignItems: "center",
          justifyContent: "space-around",
          flexDirection: "row",
          gap: 25,
          marginTop: 18,
        }}
      >
        <Button image={logo} />
        <Button image={logo} />
        <Button image={logo} />
        <Button image={logo} />
      </View>

      <View
        style={{
          alignItems: "center",
          justifyContent: "space-around",
          flexDirection: "row",
          gap: 25,
          marginTop: 18,
        }}
      >
        <Button image={logo} />
        <Button image={logo} />
        <Button image={logo} />
        <Button2 />
      </View>
    </View>
  );
};

export default Category;

const styles = StyleSheet.create({
  title: {
    color: colors.primaryColor,
    fontSize: 20,
    fontWeight: "700",
  },
});
