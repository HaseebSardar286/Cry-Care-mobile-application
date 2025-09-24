import { View, Text, StyleSheet, Image, TouchableOpacity, Animated, ScrollView } from "react-native";
import React, { useContext, useRef, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../context/authContext";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import { moderateScale, verticalScale, scale } from "react-native-size-matters";

const UserInfo = ({ navigation }) => {
  const [state] = useContext(AuthContext);
  const { name, gender, email } = state?.user || {};
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#d7e8f5", "#f2f8fc", "transparent"]}
        style={styles.background}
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
          style={styles.backButton}
          onPress={() => navigation.navigate("Account")}
          activeOpacity={0.8}
        >
          <Icon name="arrow-back-outline" size={moderateScale(24)} color="#174684" />
        </TouchableOpacity>
        
        <Image
          source={require("../assets/crycarelogo.png")}
          style={styles.logo}
        />
      </Animated.View>

      <ScrollView 
        style={styles.scrollContainer} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View 
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.titleContainer}>
            <Text style={styles.title}>User Information</Text>
            <Text style={styles.description}>
              Here you can view your personal information.
            </Text>
            <Text style={styles.description}>
              Make sure your details are up to date for a better experience.
            </Text>
          </View>

          <View style={styles.infoCard}>
            <View style={styles.infoItem}>
              <View style={styles.infoHeader}>
                <Icon name="person-outline" size={moderateScale(20)} color="#4c8bf5" />
                <Text style={styles.infoLabel}>Full Name</Text>
              </View>
              <Text style={styles.infoValue}>{name || "Not provided"}</Text>
            </View>
            
            <View style={styles.separator} />
            
            <View style={styles.infoItem}>
              <View style={styles.infoHeader}>
                <Icon name="male-female-outline" size={moderateScale(20)} color="#34c759" />
                <Text style={styles.infoLabel}>Gender</Text>
              </View>
              <Text style={styles.infoValue}>{gender || "Not specified"}</Text>
            </View>
            
            <View style={styles.separator} />
            
            <View style={styles.infoItem}>
              <View style={styles.infoHeader}>
                <Icon name="mail-outline" size={moderateScale(20)} color="#ff9500" />
                <Text style={styles.infoLabel}>Email Address</Text>
              </View>
              <Text style={styles.infoValue}>{email || "Not provided"}</Text>
            </View>
          </View>

          <View style={styles.statusContainer}>
            <View style={styles.statusCard}>
              <Icon name="checkmark-circle-outline" size={moderateScale(24)} color="#34c759" />
              <Text style={styles.statusText}>Account Active</Text>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: "100%",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: moderateScale(20),
    marginTop: verticalScale(50),
    marginBottom: verticalScale(20),
  },
  backButton: {
    padding: moderateScale(10),
    backgroundColor: "#fff",
    borderRadius: moderateScale(25),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  logo: {
    marginRight: moderateScale(90),
    width: moderateScale(150),
    height: moderateScale(40),
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: verticalScale(30),
  },
  content: {
    paddingHorizontal: moderateScale(20),
    paddingTop: verticalScale(20),
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: verticalScale(30),
  },
  title: {
    fontSize: moderateScale(28),
    fontWeight: "bold",
    color: "#174684",
    marginBottom: verticalScale(10),
    textAlign: "center",
  },
  description: {
    fontSize: moderateScale(16),
    color: "#555",
    textAlign: "center",
    marginBottom: verticalScale(5),
    paddingHorizontal: moderateScale(20),
  },
  infoCard: {
    backgroundColor: "#fff",
    borderRadius: moderateScale(16),
    padding: moderateScale(20),
    marginBottom: verticalScale(20),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  infoItem: {
    paddingVertical: verticalScale(12),
  },
  infoHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(8),
  },
  infoLabel: {
    fontSize: moderateScale(16),
    color: "#666",
    fontWeight: "600",
    marginLeft: moderateScale(10),
  },
  infoValue: {
    fontSize: moderateScale(18),
    color: "#333",
    fontWeight: "600",
    marginLeft: moderateScale(30),
  },
  separator: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginVertical: verticalScale(8),
  },
  statusContainer: {
    alignItems: "center",
  },
  statusCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(12),
    paddingHorizontal: moderateScale(20),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusText: {
    fontSize: moderateScale(16),
    color: "#34c759",
    fontWeight: "600",
    marginLeft: moderateScale(10),
  },
});

export default UserInfo;
