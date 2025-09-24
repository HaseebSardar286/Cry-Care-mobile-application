import { Text, TouchableOpacity, StyleSheet } from "react-native";
import React from "react";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

const SubmitButton = ({ handleSubmit, btnTitle, loading }) => {
  return (
    <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
      <Text style={styles.btnText}>
        {loading ? "Please Wait..." : btnTitle}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  submitButton: {
    height: moderateScale(40),
    backgroundColor: "#2c709e",
    borderRadius: moderateScale(10),
    marginTop: verticalScale(50),
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: moderateScale(120),
  },
  btnText: {
    color: "#fff",
    fontSize: moderateScale(16),
  },
});

export default SubmitButton;
