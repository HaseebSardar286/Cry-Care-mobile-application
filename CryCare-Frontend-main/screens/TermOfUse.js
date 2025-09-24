import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";

const TermOfUse = ({ navigation }) => {
  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={["#e3f0fc", "#f7fbff", "#fff"]}
        style={StyleSheet.absoluteFill}
      />
      {/* Header/logo card */}
      <View style={{
        marginTop: 40,
        marginHorizontal: 16,
        borderRadius: 22,
        backgroundColor: "#fff",
        shadowColor: "#000",
        shadowOpacity: 0.10,
        shadowOffset: { width: 0, height: 6 },
        shadowRadius: 16,
        elevation: 8,
        alignItems: "center",
        paddingVertical: 18,
        position: "relative",
      }}>
        {/* Circular back button */}
        <TouchableOpacity
          style={{
            position: "absolute",
            left: 16,
            top: 18,
            backgroundColor: "#f7fbff",
            borderRadius: 22,
            padding: 8,
            shadowColor: "#000",
            shadowOpacity: 0.10,
            shadowOffset: { width: 0, height: 2 },
            shadowRadius: 6,
            elevation: 3,
          }}
          onPress={() => navigation.navigate("Account")}
        >
          <Icon name="arrow-back-outline" size={24} color="#174684" />
        </TouchableOpacity>
        <Image
          source={require("../assets/crycarelogo.png")}
          style={[styles.logo, { marginTop: 0 }]}
        />
        <Text style={{ fontSize: 26, fontWeight: "bold", color: "#174684", marginTop: 8, marginBottom: 2 }}>Terms of Use</Text>
        <View style={{ width: 40, height: 3, backgroundColor: "#4fc3f7", borderRadius: 2, marginTop: 4, marginBottom: 2 }} />
      </View>
      {/* Main content card */}
      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 18, paddingBottom: 32 }}>
        <View style={{
          backgroundColor: "#fff",
          borderRadius: 18,
          padding: 18,
          marginTop: 18,
          shadowColor: "#000",
          shadowOpacity: 0.06,
          shadowOffset: { width: 0, height: 2 },
          shadowRadius: 6,
          elevation: 2,
        }}>
          <Text style={{ fontSize: 18, fontWeight: "bold", color: "#174684", marginBottom: 10 }}>
            Terms of Use
          </Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 12 }}>
            Welcome to Cry-Care! By using our application, you agree to the following terms and conditions. If you do not agree with these terms, please do not use the application.
          </Text>
          <View style={{ height: 1, backgroundColor: "#e3f0fc", marginVertical: 10, borderRadius: 1 }} />
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>1. Acceptance of Terms</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 8 }}>
            By accessing or using Cry-Care, you agree to comply with and be bound by these Terms of Use.
          </Text>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>2. User Responsibilities</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 8 }}>
            Users must provide accurate information during registration and update their details as necessary. Users agree not to misuse the application or access it through unauthorized means.
          </Text>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>3. License to Use</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 8 }}>
            Cry-Care grants you a limited, non-exclusive, non-transferable license to use the application for personal, non-commercial purposes.
          </Text>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>4. Intellectual Property</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 8 }}>
            All content, features, and functionalities of Cry-Care, including but not limited to software, text, graphics, and logos, are owned by Cry-Care or its licensors and are protected by applicable copyright and trademark laws.
          </Text>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>5. Disclaimer of Warranties</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 8 }}>
            The application is provided "as is" and "as available" without warranties of any kind. We do not guarantee that the application will be error-free, secure, or uninterrupted.
          </Text>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>6. Limitation of Liability</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 8 }}>
            In no event shall Cry-Care be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of the application.
          </Text>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>7. Changes to Terms</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 8 }}>
            We reserve the right to modify these Terms of Use at any time. Changes will be effective immediately upon posting the revised terms.
          </Text>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>8. Contact Information</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify" }}>
            For any questions regarding these Terms of Use, please contact us at crycare.support@gmail.com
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
  innerText: {
    margin: 10,
    textAlign: "justify",
    fontSize: 16,
  },
  headingText: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 10,
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: 200,
  },
  logo: {
    width: 200,
    height: 53,
    alignSelf: "center",
    marginTop: 5,
  },
});

export default TermOfUse;
