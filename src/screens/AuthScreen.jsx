import React from "react";
import { View, Text, Image, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native";
// import useSocialAuth from "@/hooks/useSocialAuth";
import useSocialAuth from "../hooks/useSocialAuth";
const AuthScreen = () => {
  const { loadingStrategy, handleSocialAuth } = useSocialAuth();

  return (
    <View style={styles.container}>
      {/* DEMO IMAGE */}
      {/* <Image
        source={require("../../assets/images/auth-image.png")}
        style={styles.demoImage}
        resizeMode="contain"
      /> */}

      <View style={styles.buttonsContainer}>
        {/* GOOGLE SIGN IN BTN */}
        <TouchableOpacity
          style={[styles.socialButton, styles.shadow]}
          onPress={() => handleSocialAuth("oauth_google")}
          disabled={loadingStrategy !== null}
        >
          {loadingStrategy === "oauth_google" ? (
            <ActivityIndicator size="small" color="#4285f4" />
          ) : (
            <View style={styles.socialContent}>
              {/* <Image
                source={require("../../assets/images/google.png")}
                style={styles.socialIconGoogle}
                resizeMode="contain"
              /> */}
              <Text style={styles.socialText}>Continue with Google</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* APPLE SIGN IN BTN */}
        <TouchableOpacity
          style={[styles.socialButton, styles.shadow]}
          onPress={() => handleSocialAuth("oauth_apple")}
          disabled={loadingStrategy !== null}
        >
          {loadingStrategy === "oauth_apple" ? (
            <ActivityIndicator size="small" color="#4285f4" />
          ) : (
            <View style={styles.socialContent}>
              {/* <Image
                source={require("../../assets/images/apple.png")}
                style={styles.socialIconApple}
                resizeMode="contain"
              /> */}
              <Text style={styles.socialText}>Continue with Apple</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <Text style={styles.termsText}>
        By signing up, you agree to our{" "}
        <Text style={styles.linkText}>Terms</Text>,{" "}
        <Text style={styles.linkText}>Privacy Policy</Text>, and{" "}
        <Text style={styles.linkText}>Cookie Use</Text>
      </Text>
    </View>
  );
};

export default AuthScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 32,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  demoImage: {
    width: 240,
    height: 240,
    marginBottom: 12,
  },
  buttonsContainer: {
    marginTop: 12,
    width: "100%",
    gap: 8, // space between buttons
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  shadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2, // Android shadow
  },
  socialContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  socialIconGoogle: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  socialIconApple: {
    width: 32,
    height: 32,
    marginRight: 12,
  },
  socialText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#000000",
  },
  termsText: {
    textAlign: "center",
    fontSize: 12,
    lineHeight: 16,
    color: "#6B7280",
    marginTop: 24,
    paddingHorizontal: 8,
  },
  linkText: {
    color: "#3B82F6",
  },
});
