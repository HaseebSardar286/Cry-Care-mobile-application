import {
  View,
  Text,
  StyleSheet,
  Image,
  Alert,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import React, { useState, useContext } from "react";
import { AuthContext } from "../context/authContext";
import InputBox from "../components/InputBox";
import SubmitButton from "../components/SubmitButton";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

const Login = ({ navigation }) => {
  //global state
  const [state, setState] = useContext(AuthContext);

  //States
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  //Functions
  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else {
      const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
      if (!emailPattern.test(email)) {
        newErrors.email = "Please enter a valid email address";
      }
    }

    // Password validation
    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      
      if (!validateForm()) {
        setLoading(false);
        return;
      }

      console.log("Login Data", { email, password });

      const loginData = { email, password };
      setPassword("");
      setLoading(false);

      const { data } = await axios.post("login", {
        email,
        password,
      });
      setState(data);
      await AsyncStorage.setItem("@auth", JSON.stringify(data));

      navigation.navigate("Home");
    } catch (error) {
      let errorMessage = "Login failed. Please try again.";
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.status === 401) {
        errorMessage = "Invalid email or password";
      } else if (error.response?.status === 404) {
        errorMessage = "User not found";
      } else if (error.response?.status >= 500) {
        errorMessage = "Server error. Please try again later.";
      }
      
      setErrors({ general: errorMessage });
      setLoading(false);
      console.log(error);
    }
  };

  //temp function to check local storage data
  const getLocalStorageData = async () => {
    let data = await AsyncStorage.getItem("@auth");
    console.log("Local Storage", data);
  };
  getLocalStorageData();

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/crycarelogo.png")}
        style={styles.logo}
      />
      <Text style={styles.pageTitle}>Welcome back!</Text>
      <Text style={styles.pageTitleText}>Enter Your Details to Login</Text>
      <ScrollView style={styles.scrollContainer}>
        <View style={styles.inputContainer}>
          <InputBox
            inputTitle={"Email"}
            keyboardType="email-address"
            autoComplete="email"
            value={email}
            setValue={setEmail}
            iconName="email-outline"
            error={errors.email}
          />
          <InputBox
            inputTitle={"Password"}
            secureTextEntry={true}
            autoComplete="password"
            value={password}
            setValue={setPassword}
            iconName="lock-outline"
            error={errors.password}
          />
          <TouchableOpacity
            onPress={() => navigation.navigate("ForgetPassword")}
          >
            <Text style={styles.forgotPasswordText}>
              Forget Password?
            </Text>
          </TouchableOpacity>
        </View>

        {/* General Error Message */}
        {errors.general && (
          <View style={styles.generalErrorContainer}>
            <Text style={styles.generalErrorText}>{errors.general}</Text>
          </View>
        )}

        <SubmitButton
          btnTitle="Login"
          loading={loading}
          handleSubmit={handleSubmit}
        />

        <Text style={styles.linkText}>
          Don't have an account?{" "}
          <Text
            style={styles.link}
            onPress={() => navigation.navigate("Register")}
          >
            Sign Up
          </Text>
        </Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  logo: {
    width: moderateScale(285),
    height: moderateScale(75),
    alignSelf: "center",
    marginTop: verticalScale(80),
  },
  pageTitle: {
    fontSize: moderateScale(30),
    fontWeight: "bold",
    marginTop: verticalScale(3),
    marginBottom: verticalScale(5),
    textAlign: "center",
    color: "#174684",
  },
  pageTitleText: {
    fontSize: moderateScale(15),
    fontWeight: "bold",
    marginTop: verticalScale(1),
    marginBottom: verticalScale(20),
    textAlign: "center",
    color: "#174684",
  },
  scrollContainer: {
    backgroundColor: "#d7e8f4",
    height: verticalScale(700),
    width: "100%",
    borderTopRightRadius: moderateScale(80),
    borderTopLeftRadius: moderateScale(80),
  },
  inputContainer: {
    marginHorizontal: moderateScale(70),
    fontWeight: "bold",
    marginTop: verticalScale(20),
  },
  forgotPasswordText: {
    marginLeft: moderateScale(100),
    marginTop: verticalScale(15),
    color: "#2308d1",
    fontWeight: "bold",
    fontSize: moderateScale(14),
  },
  generalErrorContainer: {
    backgroundColor: "#ffe6e6",
    borderLeftWidth: 4,
    borderLeftColor: "#ff6b6b",
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(12),
    paddingHorizontal: moderateScale(16),
    marginHorizontal: moderateScale(70),
    marginBottom: verticalScale(16),
    shadowColor: "#ff6b6b",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  generalErrorText: {
    fontSize: moderateScale(14),
    color: "#d63031",
    fontWeight: "500",
    textAlign: "center",
  },
  linkText: {
    marginTop: verticalScale(15),
    textAlign: "center",
    fontSize: moderateScale(14),
  },
  link: {
    color: "#2308d1",
    fontWeight: "bold",
  },
});

export default Login;
