import { View, Text, StyleSheet, Image, Alert, ScrollView, TouchableOpacity, Modal } from "react-native";
import React, { useState } from "react";
import InputBox from "../components/InputBox";
import SubmitButton from "../components/SubmitButton";
import axios from "axios";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const Register = ({ navigation }) => {
  //States
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showGenderPicker, setShowGenderPicker] = useState(false);
  const [errors, setErrors] = useState({});
  
  const genderOptions = [
    { label: "Select Gender", value: "" },
    { label: "Male", value: "Male" },
    { label: "Female", value: "Female" }
  ];

  //Functions
  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    // Gender validation
    if (!gender.trim()) {
      newErrors.gender = "Please select your gender";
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

      console.log("Register Data", { name, email, password, gender });
      setLoading(false);
      const { data } = await axios.post("register", {
        name,
        gender,
        email,
        password,
      });

      Alert.alert("Registration Successful!", "You can now log in.");
      navigation.navigate("Login");
    } catch (error) {
      let errorMessage = "Registration failed. Please try again.";
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.status === 409) {
        errorMessage = "Email already exists. Please use a different email.";
      } else if (error.response?.status >= 500) {
        errorMessage = "Server error. Please try again later.";
      }
      
      setErrors({ general: errorMessage });
      setLoading(false);
      console.log(error);
    }
  };

  const handleGenderSelect = (selectedGender) => {
    setGender(selectedGender);
    setShowGenderPicker(false);
    // Clear gender error when user selects
    if (errors.gender) {
      setErrors(prev => ({ ...prev, gender: null }));
    }
  };

  const getGenderDisplayText = () => {
    if (!gender) return "Select Gender";
    return gender;
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/crycarelogo.png")}
        style={styles.logo}
      />
      <Text style={styles.pageTitle}>Register</Text>
      <Text style={styles.pageTitleText}>Enter Your Details to Register</Text>
      <ScrollView style={styles.scrollContainer}>
        <View style={styles.inputContainer}>
          <InputBox
            inputTitle={"Name"}
            value={name}
            setValue={setName}
            iconName="account-outline"
            placeholder="Enter Your Name"
            error={errors.name}
          />
          
          {/* Gender Dropdown */}
          <View>
            <Text
              style={{
                fontWeight: "bold",
                fontSize: moderateScale(17),
                color: "#174684",
                paddingTop: verticalScale(5),
              }}
            >
              Gender
            </Text>
            <TouchableOpacity
              style={[
                styles.dropdownButton,
                errors.gender && styles.dropdownButtonError
              ]}
              onPress={() => setShowGenderPicker(true)}
            >
              <Icon 
                name="account-multiple-outline" 
                style={[
                  styles.dropdownIcon,
                  errors.gender && styles.dropdownIconError
                ]} 
              />
              <Text style={[
                styles.dropdownText,
                !gender && styles.placeholderText,
                errors.gender && styles.dropdownTextError
              ]}>
                {getGenderDisplayText()}
              </Text>
              <Icon name="chevron-down" size={moderateScale(20)} color="#7995ab" />
            </TouchableOpacity>
            {errors.gender && (
              <View style={styles.errorContainer}>
                <Icon name="alert-circle" style={styles.errorIcon} />
                <Text style={styles.errorText}>{errors.gender}</Text>
              </View>
            )}
          </View>
          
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
        </View>
        <Text style={styles.linkText}>
          By clicking register, you agree on our{" "}
          <Text style={styles.link} onPress={() => navigation.navigate("PR")}>
            Privacy Policy
          </Text>
        </Text>
        
        {/* General Error Message */}
        {errors.general && (
          <View style={styles.generalErrorContainer}>
            <Text style={styles.generalErrorText}>{errors.general}</Text>
          </View>
        )}
        
        <SubmitButton
          btnTitle="Sign Up"
          loading={loading}
          handleSubmit={handleSubmit}
        />
        <Text style={styles.linkText}>
          Already Register?{" "}
          <Text
            style={styles.link}
            onPress={() => navigation.navigate("Login")}
          >
            Login
          </Text>
        </Text>
      </ScrollView>

      {/* Gender Picker Modal */}
      <Modal
        visible={showGenderPicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowGenderPicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Gender</Text>
              <TouchableOpacity
                onPress={() => setShowGenderPicker(false)}
                style={styles.closeButton}
              >
                <Icon name="close" size={moderateScale(24)} color="#666" />
              </TouchableOpacity>
            </View>
            <View style={styles.optionsContainer}>
              {genderOptions.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.optionItem,
                    gender === option.value && styles.selectedOption
                  ]}
                  onPress={() => handleGenderSelect(option.value)}
                >
                  <Text style={[
                    styles.optionText,
                    gender === option.value && styles.selectedOptionText
                  ]}>
                    {option.label}
                  </Text>
                  {gender === option.value && (
                    <Icon name="check" size={moderateScale(20)} color="#174684" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Modal>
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
    alignSelf: "center",
    backgroundColor: "#d7e8f4",
    width: "100%",
    borderTopRightRadius: moderateScale(80),
    borderTopLeftRadius: moderateScale(80),
  },
  inputContainer: {
    marginHorizontal: moderateScale(70),
    fontWeight: "bold",
  },
  dropdownButton: {
    height: moderateScale(40),
    marginBottom: verticalScale(8),
    backgroundColor: "#fff",
    borderRadius: moderateScale(10),
    marginTop: verticalScale(3),
    paddingLeft: moderateScale(10),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: moderateScale(10),
    borderWidth: 1,
    borderColor: "transparent",
  },
  dropdownButtonError: {
    borderColor: "#ff6b6b",
    backgroundColor: "#fff5f5",
  },
  dropdownIcon: {
    fontSize: moderateScale(20),
    color: "#7995ab",
    marginRight: moderateScale(10),
  },
  dropdownIconError: {
    color: "#ff6b6b",
  },
  dropdownText: {
    flex: 1,
    fontSize: moderateScale(16),
    color: "#000",
  },
  dropdownTextError: {
    color: "#d63031",
  },
  placeholderText: {
    color: "#999",
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffe6e6",
    borderLeftWidth: 4,
    borderLeftColor: "#ff6b6b",
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(8),
    paddingHorizontal: moderateScale(12),
    marginBottom: verticalScale(8),
    shadowColor: "#ff6b6b",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  errorIcon: {
    fontSize: moderateScale(16),
    color: "#ff6b6b",
    marginRight: moderateScale(8),
  },
  errorText: {
    flex: 1,
    fontSize: moderateScale(14),
    color: "#d63031",
    fontWeight: "500",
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
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: moderateScale(16),
    width: "80%",
    maxHeight: "60%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: moderateScale(20),
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  modalTitle: {
    fontSize: moderateScale(18),
    fontWeight: "bold",
    color: "#174684",
  },
  closeButton: {
    padding: moderateScale(4),
  },
  optionsContainer: {
    padding: moderateScale(10),
  },
  optionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: verticalScale(12),
    paddingHorizontal: moderateScale(16),
    borderRadius: moderateScale(8),
    marginVertical: verticalScale(2),
  },
  selectedOption: {
    backgroundColor: "#f0f8ff",
  },
  optionText: {
    fontSize: moderateScale(16),
    color: "#333",
  },
  selectedOptionText: {
    color: "#174684",
    fontWeight: "600",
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

export default Register;
