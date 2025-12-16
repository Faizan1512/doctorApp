import React from "react";
import { ScrollView, Text, TouchableOpacity, View, Image, StyleSheet } from "react-native";
import { Ionicons } from "react-native-vector-icons";
import SafeScreen from "../components/SafeScreen";

const MENU_ITEMS = [
  { id: 1, icon: "person-outline", title: "Edit Profile", color: "#3B82F6", action: "/profile" },
  { id: 2, icon: "list-outline", title: "Orders", color: "#10B981", action: "/orders" },
  { id: 3, icon: "location-outline", title: "Addresses", color: "#F59E0B", action: "/addresses" },
  { id: 4, icon: "heart-outline", title: "Wishlist", color: "#EF4444", action: "/wishlist" },
];

const ProfileScreen = ({ user, signOut }) => {
  const handleMenuPress = (action) => {
    if (action === "/profile") return;
    // navigate to action route
  };

  return (
    <SafeScreen>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.headerContainer}>
          <View style={styles.headerBox}>
            <View style={styles.headerRow}>
              <View style={styles.imageWrapper}>
                {/* <Image
                  source={require("../assets/images/electronics.png")}
                  style={styles.profileImage}
                /> */}
                <View style={[styles.checkIconWrapper, { backgroundColor: "#1DB95420" }]}>
                  <Ionicons name="checkmark" size={16} color="#121212" />
                </View>
              </View>

              <View style={styles.userInfo}>
                <Text style={styles.userName}>{user?.firstName} {user?.lastName}</Text>
                <Text style={styles.userEmail}>{user?.emailAddresses?.[0]?.emailAddress || "No email"}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* MENU ITEMS */}
        <View style={styles.menuContainer}>
          {MENU_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.menuItem, { width: "48%" }]}
              activeOpacity={0.7}
              onPress={() => handleMenuPress(item.action)}
            >
              <View style={[styles.menuIconWrapper, { backgroundColor: item.color + "20" }]}>
                <Ionicons name={item.icon} size={28} color={item.color} />
              </View>
              <Text style={styles.menuTitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* NOTIFICATIONS */}
        <View style={styles.menuBlock}>
          <TouchableOpacity style={styles.menuRow} activeOpacity={0.7}>
            <View style={styles.menuRowLeft}>
              <Ionicons name="notifications-outline" size={22} color="#fff" />
              <Text style={styles.menuRowText}>Notifications</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        {/* PRIVACY & SECURITY */}
        <View style={styles.menuBlock}>
          <TouchableOpacity style={styles.menuRow} activeOpacity={0.7}>
            <View style={styles.menuRowLeft}>
              <Ionicons name="shield-checkmark-outline" size={22} color="#fff" />
              <Text style={styles.menuRowText}>Privacy & Security</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        {/* SIGN OUT */}
        <TouchableOpacity style={styles.signOutBtn} activeOpacity={0.8} onPress={signOut}>
          <Ionicons name="log-out-outline" size={22} color="#EF4444" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>Version 1.0.0</Text>
      </ScrollView>
    </SafeScreen>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  scrollContainer: { paddingBottom: 100 },
  headerContainer: { paddingHorizontal: 24, paddingBottom: 32 },
  headerBox: { backgroundColor: "#222", borderRadius: 24, padding: 24 },
  headerRow: { flexDirection: "row", alignItems: "center" },
  imageWrapper: { position: "relative" },
  profileImage: { width: 80, height: 80, borderRadius: 40 },
  checkIconWrapper: { position: "absolute", bottom: -1, right: -1, width: 28, height: 28, borderRadius: 14, justifyContent: "center", alignItems: "center", borderWidth: 2, borderColor: "#222" },
  userInfo: { marginLeft: 16, flex: 1 },
  userName: { color: "#fff", fontSize: 24, fontWeight: "bold", marginBottom: 4 },
  userEmail: { color: "#aaa", fontSize: 14 },
  menuContainer: { flexDirection: "row", flexWrap: "wrap", marginHorizontal: 24, marginBottom: 12, justifyContent: "space-between" },
  menuItem: { backgroundColor: "#222", borderRadius: 24, padding: 24, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  menuIconWrapper: { width: 64, height: 64, borderRadius: 32, alignItems: "center", justifyContent: "center", marginBottom: 16 },
  menuTitle: { color: "#fff", fontWeight: "bold", fontSize: 16, textAlign: "center" },
  menuBlock: { marginHorizontal: 24, backgroundColor: "#222", borderRadius: 24, padding: 16, marginBottom: 12 },
  menuRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 8 },
  menuRowLeft: { flexDirection: "row", alignItems: "center" },
  menuRowText: { color: "#fff", fontWeight: "600", marginLeft: 12, fontSize: 16 },
  signOutBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", marginHorizontal: 24, marginBottom: 12, backgroundColor: "#222", borderRadius: 24, paddingVertical: 16, borderWidth: 2, borderColor: "#EF444420" },
  signOutText: { color: "#EF4444", fontWeight: "bold", fontSize: 16, marginLeft: 8 },
  versionText: { textAlign: "center", color: "#aaa", fontSize: 12, marginHorizontal: 24, marginBottom: 24 },
});
