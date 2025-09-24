import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Animated,
} from "react-native";
import React, { useContext, useState, useRef, useEffect } from "react";
import { AuthContext } from "../context/authContext";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import { ErrorMessage } from "../components/InputBox";
import axios from "axios";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { baseIP } from "../const";

const UpdateProfile = ({ navigation }) => {
  const [state] = useContext(AuthContext);
  const [name, setName] = useState(state?.user.name || "");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [email, setEmail] = useState(state?.user.email);
  const [loading, setLoading] = useState(false);
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [errors, setErrors] = useState({});
  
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

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    // Email validation
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else {
      const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
      if (!emailPattern.test(email)) {
        newErrors.email = "Please enter a valid email address";
      }
    }

    // Password validation (only if user wants to change password)
    if (oldPassword || newPassword) {
      if (!oldPassword.trim()) {
        newErrors.oldPassword = "Current password is required to change password";
      }
      if (!newPassword.trim()) {
        newErrors.newPassword = "New password is required";
      } else if (newPassword.length < 6) {
        newErrors.newPassword = "New password must be at least 6 characters";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleUpdate = async () => {
    if (loading) return;

    if (!validateForm()) return;

    try {
      setLoading(true);
      const payload = { name, email };
      if (oldPassword && newPassword) {
        payload.oldPassword = oldPassword;
        payload.newPassword = newPassword;
      }
      const { data } = await axios.put(`http://${baseIP}:8080/update`, payload);
      if (data.success) {
        Alert.alert(
          "Profile Updated",
          oldPassword ? "Please log in again." : "Your profile was updated!"
        );
        if (oldPassword) navigation.navigate("Login");
      } else {
        setErrors({ general: data.message || "Something went wrong!" });
      }
    } catch (error) {
      let errorMessage = "Update failed. Please try again.";
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.status === 400) {
        errorMessage = "Please check your input and try again.";
      } else if (error.response?.status === 401) {
        errorMessage = "Current password is incorrect.";
      } else if (error.response?.status >= 500) {
        errorMessage = "Server error. Please try again later.";
      }
      
      setErrors({ general: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  const clearError = (field) => {
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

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
          onPress={() => navigation.goBack()}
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
          {/* Title Section */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Update Profile</Text>
            <Text style={styles.subtitle}>
              Keep your profile up-to-date to ensure a personalized experience.
            </Text>
          </View>

          {/* Input Section */}
          <View style={styles.card}>
            {/* Name Input */}
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <View style={[styles.inputContainer, errors.name && styles.inputContainerError]}>
                <Icon name="person-outline" style={[styles.inputIcon, errors.name && styles.inputIconError]} />
                <TextInput
                  style={[styles.input, errors.name && styles.inputError]}
                  placeholder="Enter your full name"
                  value={name}
                  onChangeText={(text) => {
                    setName(text);
                    clearError('name');
                  }}
                  placeholderTextColor="#888"
                />
              </View>
              {errors.name && <ErrorMessage message={errors.name} visible={true} />}
            </View>

            {/* Email Input */}
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Email Address</Text>
              <View style={[styles.inputContainer, errors.email && styles.inputContainerError]}>
                <Icon name="mail-outline" style={[styles.inputIcon, errors.email && styles.inputIconError]} />
                <TextInput
                  style={[styles.input, errors.email && styles.inputError]}
                  placeholder="Enter your email"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    clearError('email');
                  }}
                  placeholderTextColor="#888"
                  keyboardType="email-address"
                />
              </View>
              {errors.email && <ErrorMessage message={errors.email} visible={true} />}
            </View>

            {/* Old Password Input */}
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Current Password (Optional)</Text>
              <View style={[styles.inputContainer, errors.oldPassword && styles.inputContainerError]}>
                <Icon name="lock-closed-outline" style={[styles.inputIcon, errors.oldPassword && styles.inputIconError]} />
                <TextInput
                  style={[styles.input, errors.oldPassword && styles.inputError]}
                  placeholder="Enter current password"
                  secureTextEntry={!showOldPassword}
                  value={oldPassword}
                  onChangeText={(text) => {
                    setOldPassword(text);
                    clearError('oldPassword');
                  }}
                  placeholderTextColor="#888"
                />
                <TouchableOpacity
                  onPress={() => setShowOldPassword(!showOldPassword)}
                  style={styles.eyeIcon}
                >
                  <Icon
                    name={showOldPassword ? "eye" : "eye-off"}
                    size={moderateScale(20)}
                    color="#888"
                  />
                </TouchableOpacity>
              </View>
              {errors.oldPassword && <ErrorMessage message={errors.oldPassword} visible={true} />}
            </View>

            {/* New Password Input */}
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>New Password (Optional)</Text>
              <View style={[styles.inputContainer, errors.newPassword && styles.inputContainerError]}>
                <Icon name="lock-open-outline" style={[styles.inputIcon, errors.newPassword && styles.inputIconError]} />
                <TextInput
                  style={[styles.input, errors.newPassword && styles.inputError]}
                  placeholder="Enter new password"
                  secureTextEntry={!showNewPassword}
                  value={newPassword}
                  onChangeText={(text) => {
                    setNewPassword(text);
                    clearError('newPassword');
                  }}
                  placeholderTextColor="#888"
                />
                <TouchableOpacity
                  onPress={() => setShowNewPassword(!showNewPassword)}
                  style={styles.eyeIcon}
                >
                  <Icon
                    name={showNewPassword ? "eye" : "eye-off"}
                    size={moderateScale(20)}
                    color="#888"
                  />
                </TouchableOpacity>
              </View>
              {errors.newPassword && <ErrorMessage message={errors.newPassword} visible={true} />}
            </View>
          </View>

          {/* General Error Message */}
          {errors.general && (
            <View style={styles.generalErrorContainer}>
              <Icon name="alert-circle" style={styles.generalErrorIcon} />
              <Text style={styles.generalErrorText}>{errors.general}</Text>
            </View>
          )}

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.backButtonContainer}
              onPress={() => navigation.goBack()}
              activeOpacity={0.8}
            >
              <Icon name="arrow-back-outline" size={moderateScale(20)} color="#174684" />
              <Text style={styles.backButtonText}>Back</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.updateButtonContainer, loading && styles.updateButtonDisabled]}
              onPress={handleUpdate}
              disabled={loading}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={loading ? ["#ccc", "#ccc"] : ["#174684", "#2c709e"]}
                style={styles.updateGradient}
              >
                {loading ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Icon name="checkmark-outline" size={moderateScale(20)} color="#fff" />
                )}
                <Text style={styles.updateButtonText}>
                  {loading ? "Updating..." : "Update Profile"}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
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
    width: moderateScale(150),
    height: moderateScale(40),
    marginRight: moderateScale(90),
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: verticalScale(30),
  },
  content: {
    paddingHorizontal: moderateScale(20),
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: verticalScale(25),
  },
  title: {
    fontSize: moderateScale(22),
    fontWeight: "bold",
    color: "#174684",
    marginBottom: verticalScale(6),
    textAlign: "center",
  },
  subtitle: {
    fontSize: moderateScale(14),
    color: "#666",
    textAlign: "center",
    lineHeight: moderateScale(20),
    paddingHorizontal: moderateScale(20),
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: moderateScale(16),
    padding: moderateScale(18),
    marginBottom: verticalScale(20),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  inputWrapper: {
    marginBottom: verticalScale(16),
  },
  inputLabel: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#174684",
    marginBottom: verticalScale(6),
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(15),
    borderWidth: 1,
    borderColor: "#e1e8ed",
  },
  inputContainerError: {
    borderColor: "#ff6b6b",
    backgroundColor: "#fff5f5",
  },
  inputIcon: {
    fontSize: moderateScale(18),
    color: "#7995ab",
    marginRight: moderateScale(12),
  },
  inputIconError: {
    color: "#ff6b6b",
  },
  input: {
    flex: 1,
    height: moderateScale(45),
    fontSize: moderateScale(14),
    color: "#333",
  },
  inputError: {
    color: "#d63031",
  },
  eyeIcon: {
    padding: moderateScale(5),
  },
  generalErrorContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffe6e6",
    borderLeftWidth: 4,
    borderLeftColor: "#ff6b6b",
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(10),
    paddingHorizontal: moderateScale(14),
    marginBottom: verticalScale(20),
    shadowColor: "#ff6b6b",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  generalErrorIcon: {
    fontSize: moderateScale(16),
    color: "#ff6b6b",
    marginRight: moderateScale(8),
  },
  generalErrorText: {
    flex: 1,
    fontSize: moderateScale(13),
    color: "#d63031",
    fontWeight: "500",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(30),
  },
  backButtonContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(10),
    paddingHorizontal: moderateScale(18),
    backgroundColor: "#fff",
    borderRadius: moderateScale(25),
    borderWidth: 1,
    borderColor: "#174684",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backButtonText: {
    fontSize: moderateScale(14),
    color: "#174684",
    fontWeight: "600",
    marginLeft: moderateScale(6),
  },
  updateButtonContainer: {
    flex: 1,
    marginLeft: moderateScale(15),
    borderRadius: moderateScale(25),
    shadowColor: "#174684",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  updateButtonDisabled: {
    opacity: 0.6,
  },
  updateGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(10),
    paddingHorizontal: moderateScale(18),
    borderRadius: moderateScale(25),
  },
  updateButtonText: {
    fontSize: moderateScale(14),
    color: "#fff",
    fontWeight: "600",
    marginLeft: moderateScale(6),
  },
});

export default UpdateProfile;

