import React, { useState } from "react";
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from "react-native";
import { colors } from "../constants/theme";

const Search: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.searchIconContainer}>
        {/* <AntDesign name="search1" size={24} color={color.primaryColor} /> */}
        <Text>Icons</Text>
      </TouchableOpacity>

      <TextInput
        style={styles.textInput}
        placeholder="Search Doctor ..."
        value={searchTerm}
        onChangeText={setSearchTerm}
      />
    </View>
  );
};

export default Search;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "transparent",
    borderRadius: 15,
    paddingHorizontal: 10,
    marginTop: 20,
    borderWidth: 1,
    borderColor: colors.primaryLighter,
  },
  searchIconContainer: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    height: 42,
  },
});
