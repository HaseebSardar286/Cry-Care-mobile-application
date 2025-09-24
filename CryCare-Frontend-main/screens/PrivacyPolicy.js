import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import React from "react";
import FooterMenu from "../components/FooterMenu";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";

const PrivacyPolicy = ({ navigation }) => {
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
        <Text style={{ fontSize: 26, fontWeight: "bold", color: "#174684", marginTop: 8, marginBottom: 2 }}>Privacy Policy</Text>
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
            Privacy Policy
          </Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 12 }}>
            This Privacy Policy outlines how Cry-Care collects, uses, and protects your personal information when you use our application.
          </Text>
          <View style={{ height: 1, backgroundColor: "#e3f0fc", marginVertical: 10, borderRadius: 1 }} />
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>1. Information We Collect</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 8 }}>
            <Text style={{ fontWeight: "bold" }}>Personal Information:</Text> We may collect personal information such as your name, email address, and any other details you provide during registration. <Text style={{ fontWeight: "bold" }}>Usage Data:</Text> We collect information about how you use the application, including your interactions with features and services.
          </Text>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>2. How We Use Your Information</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 8 }}>
            We use the information we collect for the following purposes:
            {"\n"}1. To provide and maintain our application.
            {"\n"}2. To notify you about changes to our application.
            {"\n"}3. To allow you to participate in interactive features when you choose to do so.
            {"\n"}4. To provide customer support.
            {"\n"}5. To monitor the usage of our application.
            {"\n"}6. To detect, prevent, and address technical issues.
          </Text>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>3. Data Security</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 8 }}>
            We value your data security and take appropriate measures to protect your personal information. However, no method of transmission over the internet or electronic storage is 100% secure.
          </Text>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>4. Sharing Your Information</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 8 }}>
            We do not share your personal information with third parties without your consent, except as required by law or to protect our rights.
          </Text>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>5. Your Rights</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 8 }}>
            You have the right to:
            {"\n"}1. Access and request copies of your personal information.
            {"\n"}2. Request corrections to any inaccurate information.
            {"\n"}3. Withdraw your consent at any time.
          </Text>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>6. Children's Privacy</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 8 }}>
            Cry-Care does not knowingly collect personal information from children under 2 years. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
          </Text>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>7. Changes to This Privacy Policy</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify", marginBottom: 8 }}>
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
          </Text>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#174684", marginBottom: 8, marginTop: 8 }}>8. Contact Information</Text>
          <Text style={{ fontSize: 16, color: "#333", textAlign: "justify" }}>
            For any questions regarding these Privacy Policy, please contact us at crycare.support@gmail.com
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
    height: 200,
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
  logo: {
    width: 200,
    height: 53,
    alignSelf: "center",
    marginTop: 5,
  },
});

export default PrivacyPolicy;
