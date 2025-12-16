// import Ionicons from "react-native-vector-icons/Ionicons";
import { View, Text, FlatList, TouchableOpacity, Image, ActivityIndicator, Alert, StyleSheet } from "react-native";
import useCart from "../hooks/useCart";
import useWishlist from "../hooks/useWishlist";
import { Product } from "../types";
interface ProductsGridProps {
  isLoading: boolean;
  isError: boolean;
  products: Product[];
}

const ProductsGrid = ({ products, isLoading, isError }: ProductsGridProps) => {
  const { isInWishlist, toggleWishlist, isAddingToWishlist, isRemovingFromWishlist } =
    useWishlist();
  const { isAddingToCart, addToCart } = useCart();

  const handleAddToCart = (productId: string, productName: string) => {
    addToCart(
      { productId, quantity: 1 },
      {
        onSuccess: () => Alert.alert("Success", `${productName} added to cart!`),
        onError: (error: any) => Alert.alert("Error", error?.response?.data?.error || "Failed to add to cart"),
      }
    );
  };

  const renderProduct = ({ item: product }: { item: Product }) => (
    <TouchableOpacity style={styles.productCard} activeOpacity={0.8}>
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: product.images[0] }}
          style={styles.productImage}
          resizeMode="cover"
        />
        <TouchableOpacity
          style={styles.wishlistButton}
          activeOpacity={0.7}
          onPress={() => toggleWishlist(product._id)}
          disabled={isAddingToWishlist || isRemovingFromWishlist}
        >
          {isAddingToWishlist || isRemovingFromWishlist ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            // <Ionicons
            //   name={isInWishlist(product._id) ? "heart" : "heart-outline"}
            //   size={18}
            //   color={isInWishlist(product._id) ? "#FF6B6B" : "#FFFFFF"}
            // />
            <Text>icon</Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.productDetails}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>

        <View style={styles.ratingWrapper}>
          {/* <Ionicons name="star" size={12} color="#FFC107" /> */}
                      <Text>icon</Text>

          <Text style={styles.ratingText}>{product.averageRating.toFixed(1)}</Text>
          <Text style={styles.reviewText}>({product.totalReviews})</Text>
        </View>

        <View style={styles.cartWrapper}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <TouchableOpacity
            style={styles.addButton}
            activeOpacity={0.7}
            onPress={() => handleAddToCart(product._id, product.name)}
            disabled={isAddingToCart}
          >
            {isAddingToCart ? (
              <ActivityIndicator size="small" color="#121212" />
            ) : (
              // <Ionicons name="add" size={18} color="#121212" />
                          <Text>icon</Text>

            )}
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#00D9FF" />
        <Text style={styles.loadingText}>Loading products...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.centered}>
        {/* <Ionicons name="alert-circle-outline" size={48} color="#FF6B6B" /> */}
                    <Text>icon</Text>

        <Text style={styles.errorTitle}>Failed to load products</Text>
        <Text style={styles.errorSubtitle}>Please try again later</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={products}
      renderItem={renderProduct}
      keyExtractor={(item) => item._id}
      numColumns={2}
      columnWrapperStyle={styles.columnWrapper}
      showsVerticalScrollIndicator={false}
      scrollEnabled={false}
      ListEmptyComponent={NoProductsFound}
    />
  );
};

export default ProductsGrid;

function NoProductsFound() {
  return (
    <View style={styles.centered}>
      {/* <Ionicons name="search-outline" size={48} color="#666" /> */}
                  <Text>icon</Text>

      <Text style={styles.errorTitle}>No products found</Text>
      <Text style={styles.errorSubtitle}>Try adjusting your filters</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  productCard: {
    width: "48%",
    backgroundColor: "#1F1F1F", // replace with your surface color
    borderRadius: 24,
    overflow: "hidden",
    marginBottom: 12,
  },
  imageWrapper: {
    position: "relative",
  },
  productImage: {
    width: "100%",
    height: 176,
    backgroundColor: "#2A2A2A", // background-lighter
  },
  wishlistButton: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: 8,
    borderRadius: 999,
  },
  productDetails: {
    padding: 12,
  },
  category: {
    fontSize: 12,
    color: "#999999", // text-text-secondary
    marginBottom: 4,
  },
  name: {
    fontSize: 14,
    color: "#FFFFFF", // text-text-primary
    fontWeight: "bold",
    marginBottom: 8,
  },
  ratingWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
    marginLeft: 4,
  },
  reviewText: {
    fontSize: 12,
    color: "#999999",
    marginLeft: 4,
  },
  cartWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#00D9FF", // primary color
  },
  addButton: {
    backgroundColor: "#00D9FF",
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  centered: {
    paddingVertical: 80,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: "#999999",
  },
  errorTitle: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  errorSubtitle: {
    marginTop: 4,
    fontSize: 12,
    color: "#999999",
  },
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
});
