import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import React, { useState, useContext } from "react";
import { AuthContext } from "../context/authContext";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

const About = ({ navigation }) => {
  const [state] = useContext(AuthContext);

  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={["#e3f0fc", "#f7fbff", "#fff"]}
        style={StyleSheet.absoluteFill}
      />
      {/* Header/logo card */}
      <View style={{
        marginTop: verticalScale(40),
        marginHorizontal: moderateScale(16),
        borderRadius: moderateScale(22),
        backgroundColor: "#fff",
        shadowColor: "#000",
        shadowOpacity: 0.10,
        shadowOffset: { width: 0, height: 6 },
        shadowRadius: 16,
        elevation: 8,
        alignItems: "center",
        paddingVertical: verticalScale(18),
        position: "relative",
      }}>
        {/* Circular back button */}
        <TouchableOpacity
          style={{
            position: "absolute",
            left: moderateScale(16),
            top: verticalScale(18),
            backgroundColor: "#f7fbff",
            borderRadius: moderateScale(22),
            padding: moderateScale(8),
            shadowColor: "#000",
            shadowOpacity: 0.10,
            shadowOffset: { width: 0, height: 2 },
            shadowRadius: 6,
            elevation: 3,
          }}
          onPress={() => navigation.navigate("Account")}
        >
          <Icon name="arrow-back-outline" size={moderateScale(24)} color="#174684" />
        </TouchableOpacity>
        <Image
          source={require("../assets/crycarelogo.png")}
          style={[styles.logo, { marginTop: 0 }]}
        />
        <Text style={{ fontSize: moderateScale(26), fontWeight: "bold", color: "#174684", marginTop: verticalScale(8), marginBottom: verticalScale(2) }}>About Cry-Care</Text>
        <View style={{ width: moderateScale(40), height: moderateScale(3), backgroundColor: "#4fc3f7", borderRadius: moderateScale(2), marginTop: verticalScale(4), marginBottom: verticalScale(2) }} />
      </View>
      {/* Main content card */}
      <ScrollView contentContainerStyle={{ paddingHorizontal: moderateScale(16), paddingTop: verticalScale(18), paddingBottom: verticalScale(32) }}>
        <View style={{
          backgroundColor: "#fff",
          borderRadius: moderateScale(18),
          padding: moderateScale(18),
          marginTop: verticalScale(18),
          shadowColor: "#000",
          shadowOpacity: 0.06,
          shadowOffset: { width: 0, height: 2 },
          shadowRadius: 6,
          elevation: 2,
        }}>
          <Text style={{ fontSize: moderateScale(18), fontWeight: "bold", color: "#174684", marginBottom: verticalScale(10) }}>
            Cry-Care: <Text style={{ fontWeight: "bold", color: "#4fc3f7" }}>Intelligent Baby Cry Recognition and Healthcare Assistant</Text>
          </Text>
          <Text style={{ fontSize: moderateScale(16), color: "#333", textAlign: "justify", marginBottom: verticalScale(12) }}>
            Cry-Care is an innovative project designed to bridge the communication gap between infants and their caregivers by accurately interpreting baby cries using advanced machine learning and audio processing techniques. Understanding a baby's needs based on their cry patterns is a persistent challenge for parents and caregivers, leading to potential delays in responding to a baby's <Text style={{ fontWeight: "bold" }}>discomfort, hunger, pain, or need for sleep.</Text>
          </Text>
          <View style={{ height: 1, backgroundColor: "#e3f0fc", marginVertical: verticalScale(10), borderRadius: 1 }} />
          <Text style={{ fontSize: moderateScale(16), color: "#333", textAlign: "justify" }}>
            <Text style={{ fontWeight: "bold", color: "#4fc3f7" }}>Cry-Care</Text> addresses this issue by developing a sophisticated web application capable of analyzing audio recordings of baby cries, classifying them into specific categories such as hunger, discomfort, belly pain, burping, and tiredness. The early years of a child's life are critical for their development, and effective communication between a baby and their caregivers is essential for ensuring their well-being. However, one of the most common challenges new parents and caregivers face is interpreting a baby's cries, which are often the primary form of communication for infants. Babies cry for various reasons, such as hunger, discomfort, pain, or tiredness.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    position: "relative",
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: verticalScale(200),
  },
  logo: {
    width: moderateScale(200),
    height: moderateScale(53),
    alignSelf: "center",
  },
});

export default About;
