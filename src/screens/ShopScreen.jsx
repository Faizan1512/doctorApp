import React, { useMemo, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, TextInput, Image, StyleSheet } from "react-native";
// import { Ionicons } from "react-native-vector-icons";
import SafeScreen from "../components/SafeScreen";
import ProductsGrid from "../components/ProductsGrid";
import useProducts from "../hooks/useProducts";
const CATEGORIES = [
  { name: "All", image: require("../assets/images/electronics.png")},
  { name: "Electronics", image: require("../assets/images/electronics.png") },
  { name: "Fashion", image: require("../assets/images/electronics.png") },
  { name: "Sports", image: require("../assets/images/electronics.png") },
  { name: "Books", image: require("../assets/images/electronics.png") },
];

const ShopScreen = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { data: products, isLoading, isError } = useProducts();

  const filteredProducts = useMemo(() => {
    if (!products) return [];

    let filtered = products;

    if (selectedCategory !== "All") {
      filtered = filtered.filter((product) => product.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [products, selectedCategory, searchQuery]);

  return (
    <SafeScreen>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.headerContainer}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>Shop</Text>
            <Text style={styles.subtitle}>Browse all products</Text>
          </View>

          <TouchableOpacity style={styles.optionsButton} activeOpacity={0.7}>
            {/* <Ionicons name="options-outline" size={22} color={"#fff"} /> */}
          </TouchableOpacity>
        </View>

        {/* SEARCH BAR */}
        <View style={styles.searchContainer}>
          {/* <Ionicons color={"#666"} size={22} name="search" /> */}
          <TextInput
            placeholder="Search for products"
            placeholderTextColor={"#666"}
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* CATEGORY FILTER */}
        <View style={styles.categoryContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.name;
              return (
                <TouchableOpacity
                  key={category.name}
                  onPress={() => setSelectedCategory(category.name)}
                  style={[
                    styles.categoryButton,
                    isSelected ? styles.categorySelected : styles.categoryUnselected,
                  ]}
                >
                  {category.icon ? (
                    // <Ionicons
                    //   name={category.icon}
                    //   size={36}
                    //   color={isSelected ? "#121212" : "#fff"}
                    // />
                    <Text></Text>
                  ) : (
                    <Image source={category.image} style={styles.categoryImage} resizeMode="contain" />
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* PRODUCTS */}
        <View style={styles.productsContainer}>
          <View style={styles.productsHeader}>
            <Text style={styles.productsTitle}>Products</Text>
            <Text style={styles.productsCount}>{filteredProducts.length} items</Text>
          </View>

          <ProductsGrid products={filteredProducts} isLoading={isLoading} isError={isError} />
        </View>
      </ScrollView>
    </SafeScreen>
  );
};

export default ShopScreen;

const styles = StyleSheet.create({
  scrollContainer: { paddingBottom: 100 },
  headerContainer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 24, paddingVertical: 16 },
  headerTextContainer: {},
  title: { fontSize: 28, fontWeight: "bold", color: "#fff" },
  subtitle: { fontSize: 14, color: "#aaa", marginTop: 4 },
  optionsButton: { backgroundColor: "rgba(255,255,255,0.1)", padding: 12, borderRadius: 999 },
  searchContainer: { flexDirection: "row", alignItems: "center", backgroundColor: "#222", paddingHorizontal: 20, paddingVertical: 12, borderRadius: 24, marginHorizontal: 24, marginBottom: 16 },
  searchInput: { flex: 1, marginLeft: 12, fontSize: 16, color: "#fff" },
  categoryContainer: { marginBottom: 24 },
  categoryScroll: { paddingHorizontal: 20 },
  categoryButton: { width: 80, height: 80, borderRadius: 24, marginRight: 12, justifyContent: "center", alignItems: "center", overflow: "hidden" },
  categorySelected: { backgroundColor: "#1DB954" },
  categoryUnselected: { backgroundColor: "#333" },
  categoryImage: { width: 48, height: 48 },
  productsContainer: { paddingHorizontal: 24, marginBottom: 24 },
  productsHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  productsTitle: { fontSize: 18, fontWeight: "bold", color: "#fff" },
  productsCount: { fontSize: 14, color: "#aaa" },
});
