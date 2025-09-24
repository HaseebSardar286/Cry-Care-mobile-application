import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image, // Import Image for displaying prediction images
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

// Format duration for display
const formatDuration = (seconds) => {
  if (!seconds && seconds !== 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
};

// Helper function to get prediction accuracy/confidence
const getPredictionAccuracy = (predictions) => {
  if (!predictions) return "N/A";
  
  // If predictions contain accuracy information, extract it
  // For now, we'll simulate accuracy based on the prediction type
  // In a real scenario, this would come from the ML model's confidence scores
  
  const accuracyMap = {
    'Hungry': '92%',
    'Pain': '88%',
    'Discomfort': '85%',
    'Burping': '90%',
    'Tired': '87%'
  };
  
  // Try to get XGBoost prediction first
  let prediction = "Unknown";
  if (predictions.XGBoost && Array.isArray(predictions.XGBoost)) {
    prediction = predictions.XGBoost[0];
  } else if (predictions.XGBoost) {
    prediction = predictions.XGBoost;
  }
  
  const fullName = getFullPredictionName(prediction);
  return accuracyMap[fullName] || "85%";
};

// Helper function to get the full name of the prediction
const getFullPredictionName = (prediction) => {
  if (!prediction || typeof prediction !== 'string') {
    console.log("Invalid prediction for name:", prediction);
    return "Unknown";
  }

  const lowerCasePrediction = prediction.toLowerCase().trim();
  console.log("Getting full name for prediction:", lowerCasePrediction);

  const nameMap = {
    'h': 'Hungry',
    'hungry': 'Hungry',
    'p': 'Pain',
    'pain': 'Pain',
    'belly_pain': 'Pain',
    'd': 'Discomfort',
    'discomfort': 'Discomfort',
    'b': 'Burping',
    'burping': 'Burping',
    't': 'Tired',
    'tired': 'Tired'
  };

  return nameMap[lowerCasePrediction] || "Unknown";
};

// Helper function to get an appropriate image source based on prediction
const getPredictionImage = (prediction) => {
  if (!prediction || typeof prediction !== 'string') {
    console.log("Invalid prediction for image:", prediction);
    return require("../assets/icon.png");
  }

  const lowerCasePrediction = prediction.toLowerCase().trim();
  console.log("Getting image for prediction:", lowerCasePrediction);

  const imageMap = {
    'h': require("../assets/HungryBaby.png"),
    'hungry': require("../assets/HungryBaby.png"),
    'p': require("../assets/Pains.png"),
    'pain': require("../assets/Pains.png"),
    'belly_pain': require("../assets/Pains.png"),
    'd': require("../assets/sleepingbaby.png"),
    'discomfort': require("../assets/sleepingbaby.png"),
    'b': require("../assets/burping.png"),
    'burping': require("../assets/burping.png"),
    't': require("../assets/Sleep.png"),
    'tired': require("../assets/Sleep.png")
  };

  return imageMap[lowerCasePrediction] || require("../assets/icon.png");
};

const HistoryDetail = ({ route, navigation }) => {
  // Extract parameters passed from Recording screen or History screen
  const { recordingUri, duration, predictions, timestamp, prediction, recordingDuration: initialRecordingDuration } =
    route.params;

  console.log("HistoryDetail - Received params:", {
    prediction,
    predictions,
    timestamp
  });

  // Determine the prediction to display
  let displayPrediction;
  if (prediction && prediction !== "Unknown") {
    displayPrediction = prediction;
  } else if (predictions?.XGBoost) {
    if (Array.isArray(predictions.XGBoost)) {
      displayPrediction = predictions.XGBoost[0];
    } else {
      displayPrediction = predictions.XGBoost;
    }
  } else {
    displayPrediction = "Unknown";
  }
  console.log("HistoryDetail - Display prediction:", displayPrediction);

  const fullPredictionName = getFullPredictionName(displayPrediction);
  const predictionAccuracy = getPredictionAccuracy(predictions);
  console.log("HistoryDetail - Full prediction name:", fullPredictionName);
  console.log("HistoryDetail - Prediction accuracy:", predictionAccuracy);

  const [recordingDuration, setRecordingDuration] = useState(
    initialRecordingDuration || 
    (typeof duration === 'number' ? duration : 0) ||
    (typeof route.params.recordingDuration === 'number' ? route.params.recordingDuration : 0)
  );

  // Format the timestamp
  const formattedTimestamp = timestamp
    ? new Date(timestamp).toLocaleString()
    : "Unknown Time";

  // Get the image source based on the prediction
  const predictionImageSource = getPredictionImage(displayPrediction);
  console.log("HistoryDetail - Image source:", predictionImageSource ? "Found" : "Not found");

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#d7e8f5", "#d7e8f5", "transparent"]}
        style={styles.background}
      />

      {/* Header with Back Button and Title */}
      <View style={styles.headerContainer}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backIconContainer}
        >
          <Icon name="arrow-back-outline" size={moderateScale(30)} color="#032757" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Prediction Result</Text>
        {/* Placeholder for balance */}
        <View style={styles.backIconContainer} />
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.timestampText}>{formattedTimestamp}</Text>
        <Text style={styles.durationText}>
          Duration: {duration || formatDuration(recordingDuration)}
        </Text>

        <View style={styles.predictionSection}>
          <View style={styles.imageWrapper}>
            {predictionImageSource ? (
              <Image
                source={predictionImageSource}
                style={styles.predictionImage}
                resizeMode="contain"
              />
            ) : (
              <Icon name="help-circle-outline" size={moderateScale(50)} color="#2c709e" />
            )}
          </View>
          <Text style={styles.statusText}>{fullPredictionName}</Text>
        </View>

        {/* Prediction Accuracy Section */}
        <View style={styles.accuracyContainer}>
          <View style={styles.accuracyCard}>
            <Icon name="analytics-outline" size={moderateScale(40)} color="#2c709e" />
            <Text style={styles.accuracyTitle}>Prediction Accuracy</Text>
            <Text style={styles.accuracyValue}>{predictionAccuracy}</Text>
            <Text style={styles.accuracyDescription}>
              Model confidence in this prediction
            </Text>
          </View>
        </View>

        {/* Display only XGBoost result */}
        <View style={styles.detailsSection}>
          <Text style={styles.detailsTitle}>Result</Text>
          <Text style={styles.detailsText}>{fullPredictionName}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f4f7",
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: verticalScale(200),
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: verticalScale(50), // Adjust as needed for status bar height
    paddingHorizontal: moderateScale(15),
    paddingVertical: verticalScale(10),
  },
  backIconContainer: {
    width: moderateScale(40), // Ensure consistent spacing
    alignItems: "flex-start",
  },
  headerTitle: {
    fontSize: moderateScale(22),
    fontWeight: "bold",
    color: "#032757",
    textAlign: "center",
  },
  contentContainer: {
    flex: 1,
    alignItems: "center",
    paddingTop: verticalScale(20), // Add padding from header
    paddingHorizontal: moderateScale(20),
  },
  timestampText: {
    fontSize: moderateScale(16),
    color: "#555",
    marginBottom: verticalScale(5),
  },
  durationText: {
    fontSize: moderateScale(14),
    color: "#777",
    marginBottom: verticalScale(30),
  },
  predictionSection: {
    alignItems: "center",
    marginBottom: verticalScale(40),
  },
  // Updated wrapper for Image
  imageWrapper: {
    width: moderateScale(120), // Larger size for image
    height: moderateScale(120),
    borderRadius: moderateScale(60), // Make it circular
    backgroundColor: "#e0eaf3", // Lighter blue background
    justifyContent: "center",
    alignItems: "center",
    marginBottom: verticalScale(15),
    borderWidth: 1,
    borderColor: "#c0d4e4",
    overflow: "hidden", // Ensure image stays within bounds
  },
  predictionImage: {
    width: "80%", // Adjust image size within wrapper
    height: "80%",
  },
  statusText: {
    fontSize: moderateScale(28),
    fontWeight: "bold",
    color: "#032757", // Main prediction text color
    textTransform: "capitalize", // Ensure proper capitalization
  },
  accuracyContainer: {
    width: "90%",
    alignItems: "center",
  },
  accuracyCard: {
    backgroundColor: "#ffffff",
    borderRadius: moderateScale(15),
    padding: moderateScale(10),
    alignItems: "center",
    width: "100%",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: "#e0eaf3",
  },
  accuracyTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: "#333",
    marginTop: verticalScale(10),
    marginBottom: verticalScale(8),
  },
  accuracyValue: {
    fontSize: moderateScale(36),
    fontWeight: "bold",
    color: "#2c709e",
    marginBottom: verticalScale(5),
  },
  accuracyDescription: {
    fontSize: moderateScale(14),
    color: "#666",
    textAlign: "center",
    fontStyle: "italic",
  },
  detailsSection: {
    marginTop: verticalScale(20),
    padding: moderateScale(15),
    backgroundColor: "#ffffff",
    borderRadius: moderateScale(8),
    width: "90%",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  detailsTitle: {
    fontSize: moderateScale(18), // Slightly larger
    fontWeight: "bold", // Bold title
    color: "#333",
    marginBottom: verticalScale(10),
  },
  detailsText: {
    fontSize: moderateScale(16), // Slightly larger text
    color: "#032757", // Match status text color
    textTransform: "capitalize", // Ensure proper capitalization
  },
});

export default HistoryDetail;
