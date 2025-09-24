import { View, Text, StyleSheet, TextInput, TouchableOpacity, Animated } from "react-native";
import React, { useState, useEffect, useRef } from "react";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

// Reusable Error Message Component
export const ErrorMessage = ({ message, visible }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-20)).current;

  useEffect(() => {
    if (visible && message) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: -20,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, message]);

  if (!visible || !message) return null;

  return (
    <Animated.View
      style={[
        styles.errorContainer,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <Icon name="alert-circle" style={styles.errorIcon} />
      <Text style={styles.errorText}>{message}</Text>
    </Animated.View>
  );
};

const InputBox = ({
  inputTitle,
  keyboardType,
  autoComplete,
  secureTextEntry = false,
  value,
  setValue,
  iconName,
  error,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordField = secureTextEntry;

  return (
    <View>
      <Text
        style={{
          fontWeight: "bold",
          fontSize: moderateScale(17),
          color: "#174684",
          paddingTop: verticalScale(5),
        }}
      >
        {inputTitle}
      </Text>
      <View style={[styles.inputBox, error && styles.inputBoxError]}>
        <Icon name={iconName} style={[styles.icon, error && styles.iconError]} />
        <TextInput
          autoCorrect={false}
          keyboardType={keyboardType}
          autoComplete={autoComplete}
          secureTextEntry={isPasswordField ? !showPassword : secureTextEntry}
          value={value}
          name={iconName}
          onChangeText={(text) => setValue(text)}
          style={[styles.input, error && styles.inputError]}
        />
        {isPasswordField && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeIcon}
          >
            <Icon
              name={showPassword ? "eye" : "eye-off"}
              size={moderateScale(20)}
              color="#7995ab"
            />
          </TouchableOpacity>
        )}
      </View>
      {error && <ErrorMessage message={error} visible={true} />}
    </View>
  );
};

const styles = StyleSheet.create({
  inputBox: {
    height: moderateScale(40),
    marginBottom: verticalScale(8),
    backgroundColor: "#fff",
    borderRadius: moderateScale(10),
    marginTop: verticalScale(3),
    paddingLeft: moderateScale(10),
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "transparent",
  },
  inputBoxError: {
    borderColor: "#ff6b6b",
    backgroundColor: "#fff5f5",
  },
  icon: {
    fontSize: moderateScale(20),
    color: "#7995ab",
    marginRight: moderateScale(10),
  },
  iconError: {
    color: "#ff6b6b",
  },
  input: {
    flex: 1,
    height: "100%",
    fontSize: moderateScale(16),
    color: "#000",
  },
  inputError: {
    color: "#d63031",
  },
  eyeIcon: {
    padding: moderateScale(5),
    marginRight: moderateScale(5),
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
});

export default InputBox;
