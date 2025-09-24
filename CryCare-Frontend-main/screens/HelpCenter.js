import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  PanResponder,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import FooterMenu from "../components/FooterMenu";
import { moderateScale, verticalScale } from "react-native-size-matters";

const { width: screenWidth } = Dimensions.get("window");

const tabs = [
  { key: "intro", title: "Introduction" },
  { key: "installation", title: "Installation" },
  { key: "features", title: "Features" },
  { key: "faq", title: "FAQs" },
];

export default function HelpCenter() {
  const [activeTab, setActiveTab] = React.useState("intro");

  // Find the index of the current tab
  const currentTabIndex = tabs.findIndex((tab) => tab.key === activeTab);

  // PanResponder for swipe gestures
  const panResponder = React.useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        // Only respond to horizontal swipes
        return Math.abs(gestureState.dx) > 20 && Math.abs(gestureState.dy) < 20;
      },
      onPanResponderRelease: (evt, gestureState) => {
        if (gestureState.dx < -40 && currentTabIndex < tabs.length - 1) {
          // Swipe left: next tab
          setActiveTab(tabs[currentTabIndex + 1].key);
        } else if (gestureState.dx > 40 && currentTabIndex > 0) {
          // Swipe right: previous tab
          setActiveTab(tabs[currentTabIndex - 1].key);
        }
      },
    })
  ).current;

  const renderContent = () => {
    switch (activeTab) {
      case "intro":
        return (
          <Text style={styles.contentText}>
            Cry-Care is a mobile application that uses Artificial Intelligence
            to analyze baby cries and provide real-time insights to caregivers.
            It identifies common needs such as hunger, pain, discomfort,
            burping, and tiredness through smart audio classification.
          </Text>
        );
      case "installation":
        return (
          <Text style={styles.contentText}>
            For Android:{"\n"}- Go to Google Play Store{"\n"}- Search "Cry-Care"
            and install the app{"\n"}- Open the app and allow required
            permissions{"\n\n"}
            For iOS:{"\n"}- Go to Apple App Store{"\n"}- Search "Cry-Care" and
            install the app{"\n"}- Open the app and allow required permissions
          </Text>
        );
      case "features":
        return (
          <Text style={styles.contentText}>
            - 🎙️ Real-time Baby Cry Recording{"\n"}- 🤖 AI-Based Cry
            Classification (Hunger, Pain, Tiredness, etc.){"\n"}- 📊 Cry History
            Log with Timestamps{"\n"}- 👶 Baby Profile Management{"\n"}- 🔔 Push
            Notifications for Analysis Results{"\n"}- 📤 Export Cry Logs
            (CSV/PDF){"\n"}- 🛠️ Settings: Notifications, Themes, Language
          </Text>
        );
      case "faq":
        return (
          <Text style={styles.contentText}>
            Q: Is the app free?{"\n"}
            A: Yes, Cry-Care is free to download and use for all caregivers.
            {"\n\n"}
            Q: How accurate is the cry detection?{"\n"}
            A: The AI model has been trained with high accuracy and performs
            well in real-life scenarios.{"\n\n"}
            Q: Do I need internet access?{"\n"}
            A: Yes, internet is required to send audio for AI analysis.{"\n\n"}
            Q: Is my baby's data safe?{"\n"}
            A: Absolutely. All data is encrypted and securely stored.
          </Text>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.outerContainer}>
      {/* Gradient Header */}
      <LinearGradient
        colors={["#d7e8f4", "#f9fcff"]}
        style={styles.headerBackground}
      >
        <View style={styles.headerContent}>
          <Image
            source={require("../assets/crycarelogo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>Help Center</Text>
        </View>
      </LinearGradient>

      {/* Main Content */}
      <View style={styles.flexContent}>
        {/* Tabs */}
        <View style={styles.tabBar}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[
                styles.tabButton,
                activeTab === tab.key && styles.activeTab,
              ]}
              onPress={() => setActiveTab(tab.key)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab.key && styles.activeTabText,
                ]}
              >
                {tab.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Card Content with swipe gesture */}
        <View style={styles.cardContainerWrapper}>
          <View style={styles.cardContainer} {...panResponder.panHandlers}>
            <ScrollView contentContainerStyle={styles.cardScrollContent}>
              {renderContent()}
            </ScrollView>
          </View>
        </View>
      </View>

      {/* Footer */}
      <FooterMenu />
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: "#f9fcff",
  },
  headerBackground: {
    width: "100%",
    height: verticalScale(140),
    borderBottomLeftRadius: moderateScale(40),
    borderBottomRightRadius: moderateScale(40),
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: verticalScale(10),
  },
  headerContent: {
    alignItems: "center",
  },
  logo: {
    width: moderateScale(150),
    height: moderateScale(40),
    marginTop: verticalScale(40),
    marginBottom: verticalScale(5),
  },
  title: {
    fontSize: moderateScale(26),
    fontWeight: "bold",
    color: "#174684",
    textAlign: "center",
    marginBottom: verticalScale(5),
  },
  flexContent: {
    flex: 1,
    paddingHorizontal: moderateScale(16),
    paddingTop: verticalScale(10),
    paddingBottom: verticalScale(20),
  },
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(18),
    marginTop: verticalScale(10),
    backgroundColor: "#eaf3fa",
    borderRadius: moderateScale(25),
    padding: moderateScale(6),
    alignSelf: "center",
    width: screenWidth - moderateScale(32),
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  tabButton: {
    flex: 1,
    paddingVertical: verticalScale(10),
    marginHorizontal: moderateScale(4),
    borderRadius: moderateScale(20),
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
  },
  activeTab: {
    backgroundColor: "#2c709e",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  tabText: {
    fontSize: moderateScale(10),
    fontWeight: "600",
    color: "#174684",
  },
  activeTabText: {
    color: "#fff",
  },
  cardContainerWrapper: {
    flex: 1,
    justifyContent: "center",
  },
  cardContainer: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: moderateScale(18),
    padding: moderateScale(18),
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 4,
    marginBottom: verticalScale(20),
    minWidth: "90%",
    alignSelf: "center",
    justifyContent: "center",
  },
  cardScrollContent: {
    flexGrow: 1,
    justifyContent: "start",
  },
  contentText: {
    fontSize: moderateScale(16),
    lineHeight: moderateScale(24),
    color: "#444",
  },
});
