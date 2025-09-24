import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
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

const ContactUs = ({ navigation }) => {
  const [state] = useContext(AuthContext);
  const [name, setName] = useState(state?.user.name || "");
  const [email, setEmail] = useState(state?.user.email || "");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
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

    // Comment validation
    if (!comment.trim()) {
      newErrors.comment = "Comment is required";
    } else if (comment.trim().length < 10) {
      newErrors.comment = "Comment must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (loading) return;

    if (!validateForm()) return;

    try {
      setLoading(true);
      // Send comment to your backend
      const response = await axios.post(`http://${baseIP}:8080/comments`, {
        name,
        email,
        comment,
      });
      Alert.alert("Success", response.data.message);
      // Clear inputs
      setName("");
      setEmail("");
      setComment("");
      setErrors({});
    } catch (error) {
      let errorMessage = "There was an issue sending your message. Please try again.";
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.status >= 500) {
        errorMessage = "Server error. Please try again later.";
      } else if (error.response?.status === 400) {
        errorMessage = "Please check your input and try again.";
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
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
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
          style={styles.backButtonContainer}
          onPress={() => navigation.navigate("Account")}
        >
          <Icon name="arrow-back-outline" size={moderateScale(24)} color="#174684" />
        </TouchableOpacity>

        <Image
          source={require("../assets/crycarelogo.png")}
          style={styles.logo}
        />
      </Animated.View>

      <ScrollView style={styles.scrollContainer} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Animated.View 
          style={[
            styles.contentContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Contact Us</Text>
            <Text style={styles.subtitle}>
              If you have any questions or queries, feel free to contact us.
            </Text>
          </View>

          <View style={styles.inputContainer}>
            {/* Name Input */}
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Name</Text>
              <View style={[styles.inputBox, errors.name && styles.inputBoxError]}>
                <Icon name="person-outline" style={[styles.inputIcon, errors.name && styles.inputIconError]} />
                <TextInput
                  style={[styles.input, errors.name && styles.inputError]}
                  placeholder="Enter your name"
                  value={name}
                  onChangeText={(text) => {
                    setName(text);
                    clearError('name');
                  }}
                />
              </View>
              {errors.name && <ErrorMessage message={errors.name} visible={true} />}
            </View>

            {/* Email Input */}
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Email Address</Text>
              <View style={[styles.inputBox, errors.email && styles.inputBoxError]}>
                <Icon name="mail-outline" style={[styles.inputIcon, errors.email && styles.inputIconError]} />
                <TextInput
                  style={[styles.input, errors.email && styles.inputError]}
                  placeholder="Enter your email"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    clearError('email');
                  }}
                  keyboardType="email-address"
                />
              </View>
              {errors.email && <ErrorMessage message={errors.email} visible={true} />}
            </View>

            {/* Comment Input */}
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Message</Text>
              <View style={[styles.inputBox, styles.commentBox, errors.comment && styles.inputBoxError]}>
                <Icon name="chatbubble-outline" style={[styles.inputIcon, errors.comment && styles.inputIconError]} />
                <TextInput
                  style={[styles.input, styles.commentInput, errors.comment && styles.inputError]}
                  placeholder="Write your message here..."
                  multiline
                  numberOfLines={4}
                  value={comment}
                  onChangeText={(text) => {
                    setComment(text);
                    clearError('comment');
                  }}
                  textAlignVertical="top"
                />
              </View>
              {errors.comment && <ErrorMessage message={errors.comment} visible={true} />}
            </View>
          </View>

          {/* General Error Message */}
          {errors.general && (
            <View style={styles.generalErrorContainer}>
              <Icon name="alert-circle" style={styles.generalErrorIcon} />
              <Text style={styles.generalErrorText}>{errors.general}</Text>
            </View>
          )}

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.navigate("Account")}
              disabled={loading}
            >
              <Icon name="arrow-back-outline" size={moderateScale(20)} color="#174684" />
              <Text style={styles.backButtonText}>Back</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.submitButton, loading && styles.submitButtonDisabled]}
              onPress={handleSubmit}
              disabled={loading}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={loading ? ["#ccc", "#ccc"] : ["#174684", "#2c709e"]}
                style={styles.submitGradient}
              >
                {loading ? (
                  <Icon name="reload-circle-outline" size={moderateScale(20)} color="#fff" />
                ) : (
                  <Icon name="send-outline" size={moderateScale(20)} color="#fff" />
                )}
                <Text style={styles.submitText}>
                  {loading ? "Sending..." : "Send Message"}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  backButtonContainer: {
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
  contentContainer: {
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
  inputContainer: {
    marginBottom: verticalScale(20),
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
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(15),
    borderWidth: 1,
    borderColor: "#e1e8ed",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  inputBoxError: {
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
    fontSize: moderateScale(14),
    color: "#333",
    paddingVertical: verticalScale(10),
  },
  inputError: {
    color: "#d63031",
  },
  commentBox: {
    alignItems: "flex-start",
    paddingTop: verticalScale(10),
  },
  commentInput: {
    minHeight: verticalScale(80),
    textAlignVertical: "top",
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
    textAlign: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(30),
  },
  backButton: {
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
  submitButton: {
    flex: 1,
    marginLeft: moderateScale(15),
    borderRadius: moderateScale(25),
    shadowColor: "#174684",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(10),
    paddingHorizontal: moderateScale(18),
    borderRadius: moderateScale(25),
  },
  submitText: {
    fontSize: moderateScale(14),
    color: "#fff",
    fontWeight: "600",
    marginLeft: moderateScale(6),
  },
});

export default ContactUs;
