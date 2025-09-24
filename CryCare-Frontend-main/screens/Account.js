import React, { useContext, useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
  Switch,
  Animated,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { AuthContext } from "../context/authContext";
import FooterMenu from "../components/FooterMenu";
import Icon from "react-native-vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { moderateScale, verticalScale, scale } from "react-native-size-matters";

const Account = ({ navigation }) => {
  const [state, setState] = useContext(AuthContext);
  const [profileImage, setProfileImage] = useState(null);
  const fadeAnim = new Animated.Value(0);
  const slideAnim = new Animated.Value(50);

  // Load the profile image from AsyncStorage
  useEffect(() => {
    const loadProfileImage = async () => {
      const savedImage = await AsyncStorage.getItem("profileImage");
      if (savedImage) {
        setProfileImage(savedImage);
      } else {
        setProfileImage(require("../assets/profileimage.png"));
      }
    };

    loadProfileImage();

    // Start animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "OK",
        onPress: () => {
          navigation.navigate("Login");
        },
      },
    ]);
  };

  const handleImagePicker = async () => {
    // Request permission
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert(
        "Permission required",
        "Please allow access to your media library to update your profile picture."
      );
      return;
    }

    // Launch image picker
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      const newImageUri = result.assets[0].uri;
      setProfileImage(newImageUri);

      // Save the profile image URI in AsyncStorage
      await AsyncStorage.setItem("profileImage", newImageUri);

      // Optionally update the user state
      const updatedUser = { ...state.user, profileImage: newImageUri };
      setState({ ...state, user: updatedUser });

      console.log("Profile image updated:", newImageUri);
    }
  };

  const navigateTo = (route) => {
    navigation.navigate(route);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#b5d2e5", "#b5d2e5", "#b5d2e5"]}
        style={styles.headerGradient}
      />

      <Animated.View
        style={[
          styles.header,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <TouchableOpacity
          onPress={handleImagePicker}
          style={styles.profileContainer}
        >
          <Image
            source={
              typeof profileImage === "string"
                ? { uri: profileImage }
                : profileImage
            }
            style={styles.profileImage}
          />
          <View style={styles.cameraIconContainer}>
            <Icon name="camera-outline" size={moderateScale(18)} color="#fff" />
          </View>
        </TouchableOpacity>
        <Text style={styles.userName}>{state?.user?.name || "User Name"}</Text>
        <Text style={styles.userEmail}>
          {state?.user?.email || "user@email.com"}
        </Text>
      </Animated.View>

      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentContainer}>
          {/* Account Options */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Account Settings</Text>
            <View style={styles.optionsContainer}>
              {[
                {
                  icon: "create-outline",
                  label: "Update Profile",
                  route: "UpdateProfile",
                  color: "#4c8bf5",
                },
                {
                  icon: "information-circle-outline",
                  label: "User Info",
                  route: "UserInfo",
                  color: "#34c759",
                },
              ].map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.optionCard}
                  onPress={() => navigateTo(item.route)}
                  activeOpacity={0.7}
                >
                  <View
                    style={[
                      styles.iconContainer,
                      { backgroundColor: item.color + "20" },
                    ]}
                  >
                    <Icon
                      name={item.icon}
                      size={moderateScale(24)}
                      color={item.color}
                    />
                  </View>
                  <Text style={styles.optionText}>{item.label}</Text>
                  <Icon
                    name="chevron-forward-outline"
                    size={moderateScale(20)}
                    color="#ccc"
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Legal & Support */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Legal & Support</Text>
            <View style={styles.optionsContainer}>
              {[
                {
                  icon: "clipboard-outline",
                  label: "Terms of Use",
                  route: "TermOfUse",
                  color: "#ff9500",
                },
                {
                  icon: "lock-closed-outline",
                  label: "Privacy Policy",
                  route: "PrivacyPolicy",
                  color: "#ff3b30",
                },
                {
                  icon: "information-outline",
                  label: "About",
                  route: "About",
                  color: "#5856d6",
                },
                {
                  icon: "person-circle-outline",
                  label: "Contact Us",
                  route: "ContactUs",
                  color: "#007aff",
                },
                {
                  icon: "help-circle-outline",
                  label: "Help Center",
                  route: "HelpCenter",
                  color: "#5ac8fa",
                },
              ].map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.optionCard}
                  onPress={() => navigateTo(item.route)}
                  activeOpacity={0.7}
                >
                  <View
                    style={[
                      styles.iconContainer,
                      { backgroundColor: item.color + "20" },
                    ]}
                  >
                    <Icon
                      name={item.icon}
                      size={moderateScale(24)}
                      color={item.color}
                    />
                  </View>
                  <Text style={styles.optionText}>{item.label}</Text>
                  <Icon
                    name="chevron-forward-outline"
                    size={moderateScale(20)}
                    color="#ccc"
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Logout Button */}
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={["#174684", "#174684"]}
              style={styles.logoutGradient}
            >
              <Icon
                name="log-out-outline"
                size={moderateScale(20)}
                color="#fff"
              />
              <Text style={styles.logoutText}>Logout</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Footer Section */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Version 1.2.1</Text>
            <Text style={styles.footerSubtext}>CryCare Baby Monitor</Text>
          </View>
        </View>
      </ScrollView>
      <FooterMenu />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  headerGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: verticalScale(200),
    borderBottomLeftRadius: moderateScale(30),
    borderBottomRightRadius: moderateScale(30),
  },
  header: {
    alignItems: "center",
    paddingTop: verticalScale(30),
    paddingBottom: verticalScale(10),
  },
  profileContainer: {
    position: "relative",
    marginBottom: verticalScale(15),
  },
  profileImage: {
    width: moderateScale(100),
    height: moderateScale(100),
    borderRadius: moderateScale(50),
    borderWidth: 2,
    borderColor: "#174684",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  cameraIconContainer: {
    position: "absolute",
    bottom: 5,
    right: 5,
    backgroundColor: "#174684",
    borderRadius: moderateScale(15),
    padding: moderateScale(6),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  userName: {
    fontSize: moderateScale(24),
    color: "#174684",
    fontWeight: "bold",
    marginBottom: verticalScale(5),
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  userEmail: {
    fontSize: moderateScale(16),
    color: "#174684",
    fontWeight: "500",
  },
  scrollContainer: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: moderateScale(20),
    paddingTop: verticalScale(20),
  },
  sectionContainer: {
    marginBottom: verticalScale(25),
  },
  sectionTitle: {
    fontSize: moderateScale(18),
    fontWeight: "bold",
    color: "#174684",
    marginBottom: verticalScale(15),
    marginLeft: moderateScale(5),
  },
  optionsContainer: {
    backgroundColor: "#fff",
    borderRadius: moderateScale(16),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: "hidden",
  },
  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(16),
    paddingHorizontal: moderateScale(20),
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  iconContainer: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    alignItems: "center",
    justifyContent: "center",
    marginRight: moderateScale(15),
  },
  optionText: {
    flex: 1,
    fontSize: moderateScale(16),
    color: "#333",
    fontWeight: "500",
  },
  logoutButton: {
    marginTop: verticalScale(20),
    marginBottom: verticalScale(30),
    borderRadius: moderateScale(25),
    shadowColor: "#174684",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  logoutGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(15),
    paddingHorizontal: moderateScale(30),
    borderRadius: moderateScale(25),
  },
  logoutText: {
    fontSize: moderateScale(16),
    color: "#fff",
    fontWeight: "bold",
    marginLeft: moderateScale(8),
  },
  footer: {
    alignItems: "center",
    marginBottom: verticalScale(20),
  },
  footerText: {
    fontSize: moderateScale(14),
    color: "#666",
    fontWeight: "500",
  },
  footerSubtext: {
    fontSize: moderateScale(12),
    color: "#999",
    marginTop: verticalScale(5),
  },
});

export default Account;
