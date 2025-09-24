import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  Alert,
  Animated,
  Easing,
} from "react-native";
import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/authContext";
import FooterMenu from "../components/FooterMenu";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { baseIP } from "../const";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

// API URL - Must match the one in Recording.js
const API_HISTORY_URL = `http://${baseIP}:8080/api/history`;

// Helper function to get appropriate icon based on prediction
const getPredictionIcon = (prediction) => {
  const lowerCasePrediction = prediction ? prediction.toLowerCase() : "";
  switch (lowerCasePrediction) {
    case "hungry":
      return "fast-food-outline";
    case "pain":
    case "belly_pain":
      return "bandage-outline";
    case "discomfort":
      return "sad-outline";
    case "burping":
      return "cloud-outline";
    case "tired":
      return "moon-outline";
    default:
      return "help-circle-outline"; // Default icon
  }
};

// Helper function to format date
const formatDate = (isoString) => {
  if (!isoString) return { date: "Unknown", time: "" };

  const date = new Date(isoString);

  // Format date: "Oct 8, 2024"
  const options = { year: "numeric", month: "short", day: "numeric" };
  const dateStr = date.toLocaleDateString(undefined, options);

  // Format time: "4:47 PM"
  const timeOptions = { hour: "numeric", minute: "numeric", hour12: true };
  const timeStr = date.toLocaleTimeString(undefined, timeOptions);

  return { date: dateStr, time: timeStr };
};

// Helper function to get the full name of the prediction
const getFullPredictionName = (prediction) => {
  if (!prediction || typeof prediction !== "string") return "Unknown";
  const lower = prediction.toLowerCase().trim();
  const map = {
    h: "Hungry",
    hungry: "Hungry",
    p: "Pain",
    pain: "Pain",
    belly_pain: "Pain",
    d: "Discomfort",
    discomfort: "Discomfort",
    b: "Burping",
    burping: "Burping",
    t: "Tired",
    tired: "Tired",
  };
  return map[lower] || "Unknown";
};

// Helper function to get the correct image based on prediction
const getPredictionImage = (prediction) => {
  if (!prediction || typeof prediction !== "string")
    return require("../assets/icon.png");
  const lower = prediction.toLowerCase().trim();
  const map = {
    h: require("../assets/HungryBaby.png"),
    hungry: require("../assets/HungryBaby.png"),
    p: require("../assets/Pains.png"),
    pain: require("../assets/Pains.png"),
    belly_pain: require("../assets/Pains.png"),
    d: require("../assets/sleepingbaby.png"),
    discomfort: require("../assets/sleepingbaby.png"),
    b: require("../assets/burping.png"),
    burping: require("../assets/burping.png"),
    t: require("../assets/Sleep.png"),
    tired: require("../assets/Sleep.png"),
  };
  return map[lower] || require("../assets/icon.png");
};

// Format duration for display
const formatDuration = (seconds) => {
  if (!seconds && seconds !== 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
};

// Add this helper to delete a history item by id
const deleteHistoryItem = async (id) => {
  try {
    console.log(`Deleting history item with ID: ${id}`);
    
    // Make sure the URL matches the backend's delete endpoint
    const response = await fetch(`${API_HISTORY_URL}/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    console.log(`Delete response status: ${response.status}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        // Treat 404 as success (item already deleted on server)
        console.log("Item not found on server, treating as successful deletion");
        return true;
      }
      const errorText = await response.text();
      console.error(`Failed to delete history item. Status: ${response.status}, Error: ${errorText}`);
      throw new Error(
        `Failed to delete history item. Status: ${response.status}`
      );
    }
    
    const responseData = await response.json();
    console.log("Delete response:", responseData);
    console.log("History item deleted successfully");
    return true;
  } catch (error) {
    console.error("Error deleting history item:", error);
    return false;
  }
};

const clearHistory = async () => {
  try {
    await AsyncStorage.removeItem("@CryCare_History");
    Alert.alert("Success", "History cleared!");
    fetchHistory();
  } catch (error) {
    Alert.alert("Error", "Failed to clear history: " + error.message);
  }
};

const History = () => {
  const navigation = useNavigation();
  const [state] = useContext(AuthContext);
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deleteInProgress, setDeleteInProgress] = useState(false);
  const [cardAnimValues, setCardAnimValues] = useState([]);

  // Function to fetch history from backend
  const fetchHistory = async () => {
    try {
      setLoading(true);
      console.log("Fetching history from:", API_HISTORY_URL);

      const response = await fetch(API_HISTORY_URL);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("Fetched history result:", result);

      // Extract data from the response structure
      const data = result.data || [];

      // Transform the data for display
      const formattedData = data.map((item) => {
        // Extract XGBoost prediction if available
        let prediction = "Unknown";
        if (
          item.predictions &&
          item.predictions.XGBoost &&
          item.predictions.XGBoost.length > 0
        ) {
          prediction = item.predictions.XGBoost[0];
          // Ensure first letter is capitalized
          prediction = prediction.charAt(0).toUpperCase() + prediction.slice(1);
        }

        const { date, time } = formatDate(item.timestamp);
        
        // Format duration properly
        let formattedDuration = "0:00";
        if (item.duration && typeof item.duration === 'number') {
          formattedDuration = formatDuration(item.duration);
        } else if (item.duration && typeof item.duration === 'string') {
          formattedDuration = item.duration;
        } else if (typeof item.recordingDuration === 'number') {
          formattedDuration = formatDuration(item.recordingDuration);
        }

        return {
          id: item.id || `history-${Math.random()}`,
          time: time,
          date: date,
          status: prediction,
          icon: getPredictionIcon(prediction),
          // Include any other data needed for HistoryDetail
          timestamp: item.timestamp,
          prediction: prediction,
          predictions: item.predictions,
          recordingUri: item.recordingUri,
          duration: formattedDuration,
          recordingDuration: item.duration || item.recordingDuration || 0,
        };
      });

      // Sort by timestamp (newest first)
      formattedData.sort((a, b) => {
        return new Date(b.timestamp) - new Date(a.timestamp);
      });

      setHistoryData(formattedData);
    } catch (error) {
      console.error("Error fetching history:", error);
      Alert.alert(
        "Error",
        "Failed to load history. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Fetch history when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      fetchHistory();
      return () => {}; // Cleanup function
    }, [])
  );

  // Pull-to-refresh handler
  const onRefresh = () => {
    setRefreshing(true);
    fetchHistory();
  };
  
  // Handle item deletion
  const handleDeleteItem = async (id) => {
    if (deleteInProgress) return;
    setDeleteInProgress(true);

    try {
      Alert.alert(
        "Delete History",
        "Are you sure you want to delete this history entry?",
        [
          { 
            text: "Cancel", 
            style: "cancel",
            onPress: () => setDeleteInProgress(false)
          },
          {
            text: "Delete",
            style: "destructive",
            onPress: async () => {
              try {
                const success = await deleteHistoryItem(id);
                
                if (success) {
                  // Remove from AsyncStorage (if used)
                  try {
                    const historyJson = await AsyncStorage.getItem("@CryCare_History");
                    let history = historyJson ? JSON.parse(historyJson) : [];
                    history = history.filter(item => item.id !== id);
                    await AsyncStorage.setItem("@CryCare_History", JSON.stringify(history));
                  } catch (e) {
                    // Ignore local storage errors
                  }

                  // Always refresh the list from backend to ensure sync
                  await fetchHistory();
                } else {
                  Alert.alert("Error", "Failed to delete the history item.");
                }
              } catch (error) {
                Alert.alert("Error", "An error occurred while deleting.");
              } finally {
                setDeleteInProgress(false);
              }
            },
          },
        ],
        { cancelable: true, onDismiss: () => setDeleteInProgress(false) }
      );
    } catch (error) {
      setDeleteInProgress(false);
    }
  };

  // Animate cards on data load
  useEffect(() => {
    if (historyData.length > 0) {
      const anims = historyData.map(() => new Animated.Value(0));
      setCardAnimValues(anims);
      Animated.stagger(80, anims.map(anim =>
        Animated.timing(anim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
          easing: Easing.out(Easing.ease),
        })
      )).start();
    }
  }, [historyData]);

  // Move CSV and export logic here so it can access historyData
  const convertToCSV = (data) => {
    if (!data || data.length === 0) return '';
    const header = ['Date', 'Time', 'Status', 'Duration', 'Prediction'];
    const rows = data.map(item => [
      item.date,
      item.time,
      getFullPredictionName(item.status),
      item.duration,
      getFullPredictionName(item.prediction),
    ]);
    const csv = [header, ...rows].map(row => row.map(field => `"${String(field).replace(/"/g, '""')}"`).join(',')).join('\n');
    return csv;
  };

  const exportHistory = async () => {
    try {
      console.log('Export button pressed');
      if (!historyData || historyData.length === 0) {
        Alert.alert('No data', 'There is no history to export.');
        console.log('No history data to export');
        return;
      }
      const csv = convertToCSV(historyData);
      console.log('CSV generated:', csv.slice(0, 200)); // Log first 200 chars
      const fileUri = FileSystem.cacheDirectory + 'crycare_history.csv';
      await FileSystem.writeAsStringAsync(fileUri, csv, { encoding: FileSystem.EncodingType.UTF8 });
      console.log('File written to:', fileUri);
      await Sharing.shareAsync(fileUri, {
        mimeType: 'text/csv',
        dialogTitle: 'Export History',
        UTI: 'public.comma-separated-values-text',
      });
      console.log('Sharing dialog opened');
    } catch (error) {
      console.log('Export error:', error);
      Alert.alert('Export Failed', 'Could not export history: ' + error.message);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#e3f0fc", "#f7fbff"]}
        style={styles.background}
      />
      <Image
        source={require("../assets/crycarelogo.png")}
        style={styles.logo}
      />
      <View style={{ height: 10 }} />
      {/* Export Button */}
      {historyData.length > 0 && (
        <TouchableOpacity
          onPress={exportHistory}
          style={{
            backgroundColor: '#174684',
            padding: moderateScale(10),
            borderRadius: moderateScale(8),
            alignSelf: 'flex-end',
            marginRight: moderateScale(10),
            marginBottom: moderateScale(2),
          }}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: moderateScale(15) }}>
            Export History
          </Text>
        </TouchableOpacity>
      )}
      <ScrollView
        style={styles.historyContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#4c8bf5"]}
          />
        }
      >
        {loading && !refreshing ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#4c8bf5" />
            <Text style={styles.loadingText}>Loading history...</Text>
          </View>
        ) : historyData.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Icon name="document-text-outline" size={moderateScale(70)} color="#b3c6e0" />
            <Text style={styles.emptyText}>No history yet!</Text>
            <Text style={styles.emptySubText}>Start recording to see your baby's cry history here.</Text>
          </View>
        ) : (
          historyData.map((item, idx) => (
            <Animated.View
              key={item.id}
              style={{
                opacity: cardAnimValues[idx] || 1,
                transform: [{ scale: cardAnimValues[idx] ? cardAnimValues[idx].interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] }) : 1 }],
                marginBottom: verticalScale(14),
              }}
            >
              <TouchableOpacity
                onPress={() => navigation.navigate("HistoryDetail", item)}
                activeOpacity={0.85}
                style={styles.historyItem}
              >
                <View style={styles.iconContainer}>
                  <Image
                    source={getPredictionImage(item.status)}
                    style={{ width: moderateScale(38), height: moderateScale(38), resizeMode: "contain" }}
                  />
                </View>
                <View style={styles.detailsContainer}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.dateText}>
                      <Icon name="calendar-outline" size={moderateScale(14)} color="#b3c6e0" /> {item.date} {item.time}
                    </Text>
                    <View style={styles.statusBadge}> 
                      <Text style={styles.statusBadgeText}>{getFullPredictionName(item.status)}</Text>
                    </View>
                  </View>
                  <View style={styles.rowBetween}>
                    <Text style={styles.durationText}>
                      <Icon name="time-outline" size={moderateScale(14)} color="#b3c6e0" /> {item.duration}
                    </Text>
                    <TouchableOpacity
                      onPress={() => handleDeleteItem(item.id)}
                      style={styles.deleteButton}
                    >
                      <Icon name="trash-outline" size={moderateScale(20)} color="#e57373" />
                    </TouchableOpacity>
                  </View>
                </View>
                <Icon name="chevron-forward-outline" size={moderateScale(24)} color="#b3c6e0" />
              </TouchableOpacity>
            </Animated.View>
          ))
        )}
        <View style={{ height: 30 }} />
      </ScrollView>
      <FooterMenu />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    position: "relative",
    backgroundColor: "#f9f9f9",
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: verticalScale(200),
  },
  logo: {
    width: moderateScale(200),
    height: moderateScale(53),
    alignSelf: "flex-start",
    marginTop: verticalScale(50),
    marginLeft: moderateScale(10),
  },
  historyContainer: {
    marginTop: verticalScale(20),
    marginHorizontal: moderateScale(10),
  },
  title: {
    fontSize: moderateScale(24),
    fontWeight: "bold",
    color: "#333",
    marginBottom: verticalScale(10),
  },
  historyItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: moderateScale(18),
    borderRadius: moderateScale(18),
    marginBottom: 0,
    shadowColor: "#000",
    shadowOpacity: 0.13,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 4,
    minHeight: moderateScale(80),
  },
  iconContainer: {
    width: moderateScale(54),
    height: moderateScale(54),
    justifyContent: "center",
    alignItems: "center",
    borderRadius: moderateScale(27),
    backgroundColor: "#e3f0fc",
    marginRight: moderateScale(18),
  },
  detailsContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  statusBadge: {
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(3),
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: moderateScale(60),
  },
  statusBadgeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: moderateScale(13),
    textTransform: 'capitalize',
  },
  deleteButton: {
    marginLeft: moderateScale(10),
    padding: moderateScale(4),
    borderRadius: moderateScale(16),
    backgroundColor: 'rgba(231,115,115,0.08)',
  },
  dateText: {
    fontSize: moderateScale(14),
    color: "#888",
  },
  loadingContainer: {
    padding: moderateScale(20),
    alignItems: "center",
  },
  loadingText: {
    marginTop: verticalScale(10),
    color: "#666",
    fontSize: moderateScale(16),
  },
  emptyContainer: {
    padding: moderateScale(40),
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    marginTop: verticalScale(10),
    fontSize: moderateScale(18),
    fontWeight: "bold",
    color: "#666",
  },
  emptySubText: {
    marginTop: verticalScale(5),
    fontSize: moderateScale(14),
    color: "#999",
    textAlign: "center",
  },
  durationText: {
    fontSize: moderateScale(14),
    color: "#888",
  },
});

export default History;