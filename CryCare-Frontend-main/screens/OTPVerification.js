import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Image,
} from "react-native";
import React, { useState, useContext, useEffect } from "react";
import axios from "axios";
import Icon from "react-native-vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { AuthContext } from "../context/authContext";
import { baseIP } from "../const";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

const OTPVerification = ({ navigation, route }) => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const email = route.params?.email;

  // If no email is provided, go back to forget password screen
  useEffect(() => {
    if (!email) {
      Alert.alert("Error", "Email is required");
      navigation.goBack();
    }
  }, [email]);

  // Handle resend timer
  useEffect(() => {
    let timer;
    if (resendDisabled && resendTimer > 0) {
      timer = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
      setResendDisabled(false);
      setResendTimer(60);
    }
    return () => clearInterval(timer);
  }, [resendDisabled, resendTimer]);

  const handleVerifyOTP = async () => {
    if (!otp) {
      Alert.alert("Error", "Please enter the OTP.");
      return;
    }

    // Validate OTP format
    if (!/^\d{6}$/.test(otp)) {
      Alert.alert("Error", "Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        `http://${baseIP}:8080/verify-otp`,
        { email, otp },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success) {
        // Navigate to reset password screen with both email and OTP
        navigation.navigate("ResetPasswordConfirm", {
          email: email,
          otp: otp,
        });
      } else {
        Alert.alert(
          "Error",
          response.data.message || "Invalid OTP. Please try again."
        );
      }
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
      Alert.alert(
        "Error",
        error.response?.data?.message || "There was an error verifying the OTP."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      setLoading(true);
      setResendDisabled(true);
      const response = await axios.post(
        `http://${baseIP}:8080/forgetpassword`,
        { email },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success) {
        Alert.alert("Success", "A new OTP has been sent to your email.");
      } else {
        Alert.alert("Error", response.data.message || "Failed to resend OTP.");
        setResendDisabled(false);
      }
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
      Alert.alert(
        "Error",
        error.response?.data?.message || "Failed to resend OTP."
      );
      setResendDisabled(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["transparent", "#d7e8f5", "transparent"]}
        style={styles.background}
      />
      <View style={{ flexDirection: "row" }}>
        <TouchableOpacity
          style={{ marginLeft: moderateScale(20), marginTop: verticalScale(65) }}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back-outline" size={moderateScale(28)} color="black" />
        </TouchableOpacity>

        <Image
          source={require("../assets/crycarelogo.png")}
          style={styles.logo}
        />
      </View>
      <View style={{ flex: 1, padding: moderateScale(20) }}>
        <Text style={styles.title}>Verify OTP</Text>
        <Text style={styles.subtitle}>
          Please enter the 6-digit OTP sent to {email}
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Enter OTP"
          value={otp}
          onChangeText={setOtp}
          keyboardType="number-pad"
          maxLength={6}
          autoCapitalize="none"
        />
        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleVerifyOTP}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "Verifying..." : "Verify OTP"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.resendButton,
            resendDisabled && styles.resendButtonDisabled,
          ]}
          onPress={handleResendOTP}
          disabled={loading || resendDisabled}
        >
          <Text
            style={[
              styles.resendText,
              resendDisabled && styles.resendTextDisabled,
            ]}
          >
            {resendDisabled ? `Resend OTP in ${resendTimer}s` : "Resend OTP"}
          </Text>
        </TouchableOpacity>
      </View>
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
    height: verticalScale(800),
  },
  logo: {
    width: moderateScale(200),
    height: moderateScale(53),
    alignSelf: "flex-start",
    marginTop: verticalScale(50),
    marginLeft: moderateScale(10),
  },
  title: {
    color: "#174684",
    fontSize: moderateScale(24),
    fontWeight: "bold",
    marginBottom: verticalScale(20),
    marginTop: verticalScale(80),
    textAlign: "left",
  },
  subtitle: {
    color: "#666",
    fontSize: moderateScale(16),
    marginBottom: verticalScale(30),
    lineHeight: moderateScale(22),
  },
  input: {
    height: moderateScale(50),
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: moderateScale(10),
    paddingHorizontal: moderateScale(10),
    marginBottom: verticalScale(15),
    backgroundColor: "#fff",
    textAlign: "center",
    fontSize: moderateScale(20),
    letterSpacing: moderateScale(5),
  },
  button: {
    backgroundColor: "#2c709e",
    padding: moderateScale(15),
    width: moderateScale(200),
    borderRadius: moderateScale(8),
    marginTop: verticalScale(20),
    alignItems: "center",
    alignSelf: "center",
  },
  buttonDisabled: {
    backgroundColor: "#a0a0a0",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  resendButton: {
    marginTop: verticalScale(15),
    padding: moderateScale(10),
  },
  resendButtonDisabled: {
    opacity: 0.5,
  },
  resendText: {
    color: "#2c709e",
    textAlign: "center",
    fontWeight: "bold",
  },
  resendTextDisabled: {
    color: "#666",
  },
});

export default OTPVerification;
