import {
  View,
  Text,
  StyleSheet,
  Image,
  Modal,
  Button,
  TouchableOpacity,
  ScrollView,
  Animated,
  Easing,
} from "react-native";
import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/authContext";
import FooterMenu from "../components/FooterMenu";
import { LinearGradient } from "expo-linear-gradient";
import { moderateScale, verticalScale } from "react-native-size-matters";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import BabyCareGuide from "./BabyCareGuide/BabyCareGuide";
import Remedies from "./Remedies/Remedies";
import chatIcon from '../assets/chat.png';

const Home = () => {
  const navigation = useNavigation();
  const [state] = useContext(AuthContext);
  const [modalVisible, setModalVisible] = useState(true);
  const [headerAnim] = useState(new Animated.Value(0));
  const [featuresAnim] = useState(new Animated.Value(0));
  const [modalScaleAnim] = useState(new Animated.Value(0.8));
  const [modalOpacityAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
      easing: Easing.out(Easing.ease),
    }).start();
    setTimeout(() => {
      Animated.spring(featuresAnim, {
        toValue: 1,
        useNativeDriver: true,
        friction: 7,
      }).start();
    }, 350);
  }, []);

  useEffect(() => {
    if (modalVisible) {
      Animated.parallel([
        Animated.spring(modalScaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          friction: 6,
        }),
        Animated.timing(modalOpacityAnim, {
          toValue: 1,
          duration: 350,
          useNativeDriver: true,
          easing: Easing.out(Easing.ease),
        })
      ]).start();
    } else {
      modalScaleAnim.setValue(0.8);
      modalOpacityAnim.setValue(0);
    }
  }, [modalVisible]);

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  const handleRecording = () => {
    navigation.navigate("Recording");
  };

  const handleSearch = () => {
    navigation.navigate("Search");
  };

  const handleContinue = () => {
    setModalVisible(false);
  };

  const handleChatBot = () => {
    navigation.navigate('ChatBot'); // Placeholder, implement ChatBot screen
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={{
          opacity: headerAnim,
          transform: [
            {
              translateY: headerAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [40, 0],
              }),
            },
          ],
        }}
      >
        <View
          style={{
            backgroundColor: "#d7e8f4",
            height: moderateScale(250),
            width: moderateScale("100%"),
            borderBottomRightRadius: moderateScale(70),
            borderBottomLeftRadius: moderateScale(70),
            shadowColor: 'black',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.12,
            shadowRadius: 4,
            elevation: 4,
          }}
        >
          <LinearGradient
            colors={["transparent", "#d7e8f5", "transparent"]}
            style={styles.background}
          />
          <View style={styles.headerContainer}>
            <Image
              source={require("../assets/crycarelogo.png")}
              style={styles.logo}
            />
          </View>
          <View style={{ flex: 1 }}>
            <TouchableOpacity
              style={styles.searchContainer}
              onPress={handleSearch}
            >
              <Icon name="search" size={20} color="#aaa" />
              <Text style={[styles.searchBar, { color: "#032757", backgroundColor: "#fff" }]}>Search...</Text>
            </TouchableOpacity>
            <Text style={styles.userName}>Hello, {state?.user.name}!</Text>
            <Text style={styles.userText}>We are here to help you!</Text>
          </View>
        </View>
      </Animated.View>
      <ScrollView>
        <Animated.View
          style={{
            opacity: featuresAnim,
            transform: [
              {
                scale: featuresAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.96, 1],
                }),
              },
            ],
          }}
        >
          <Text style={styles.featureText}>Features</Text>
          <View style={styles.tabs}>
            <View style={styles.InerTabsOptions}>
              <TouchableOpacity
                style={[styles.InerTabsoptionButton, { backgroundColor: "#d7e8f4" }]}
                onPress={handleRecording}
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Icon
                    name="mic-outline"
                    size={20}
                    color="#000"
                    style={styles.icon}
                  />
                  <Text style={[styles.InerTabsNamesRecording, { color: "#000" }]}>Recording</Text>
                </View>
                <Text style={[styles.donationText, { color: undefined }]}>You Can Manage Your Recording</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
        <BabyCareGuide />
        <Remedies />
      </ScrollView>
        <FooterMenu />
      {/* Floating AI Chatbot Button */}
      <TouchableOpacity
        style={styles.chatbotButton}
        onPress={handleChatBot}
        activeOpacity={0.85}
      >
        <Image source={chatIcon} style={styles.chatbotIcon} />
      </TouchableOpacity>
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={handleCloseModal}
      >
        <Animated.View style={[styles.modalOverlay, { opacity: modalOpacityAnim }] }>
          <Animated.View style={[styles.modalCard, { transform: [{ scale: modalScaleAnim }, { translateY: modalScaleAnim.interpolate({ inputRange: [0.8, 1], outputRange: [60, 0] }) }], opacity: modalOpacityAnim }]}> 
            <LinearGradient
              colors={["#e3f0fc", "#f7fbff"]}
              style={styles.modalGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <TouchableOpacity style={styles.closeIconContainer} onPress={handleCloseModal}>
                <View style={[styles.closeCircle, { backgroundColor: "#e3f0fc" }] }>
                  <Icon name="close" size={20} color="#174684" />
                </View>
              </TouchableOpacity>
              <Image
                source={require("../assets/crycarelogo.png")}
                style={styles.modalLogo}
                resizeMode="contain"
              />
              <Text style={styles.modalTextTitle}>Welcome to CryCare!</Text>
              <View style={styles.modalDivider} />
              <Text style={styles.modalTextSubtitle}>{state?.user.name}</Text>
              <Text style={styles.modalTextSecondary}>We're excited to help you on your parenting journey!</Text>
              <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
                <LinearGradient
                  colors={["#174684", "#174684"]}
                  style={styles.continueButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.continueButtonText}>Continue</Text>
                </LinearGradient>
              </TouchableOpacity>
            </LinearGradient>
          </Animated.View>
        </Animated.View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    position: "relative",
    backgroundColor: "#fff",
  },
  featureText: {
    color: "rgb(86, 85, 85)",
    marginLeft: moderateScale(20),
    marginTop: verticalScale(15),
    fontSize: moderateScale(22),
    fontWeight: "500",
  },
  InerTabsNamesFile: {
    marginTop: verticalScale(10),
    paddingBottom: verticalScale(10),
    fontWeight: "900",
    justifyContent: "space-between",
    marginRight: 10,
  },
  InerTabsNamesRecording: {
    marginTop: verticalScale(10),
    paddingBottom: verticalScale(10),
    fontWeight: "900",
    justifyContent: "space-between",
    marginRight: moderateScale(27),
  },
  InerTabsOptions: {
    flexDirection: "row",
  },
  InerTabsoptionButton: {
    width: "70%",
    height: moderateScale(100),
    padding: moderateScale(15),
    backgroundColor: "#d7e8f4",
    borderRadius: moderateScale(15),
    marginVertical: verticalScale(10),
    alignItems: "flex-start",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  tabsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: verticalScale(20),
  },
  GuideTabsoptionButton: {
    width: "40%",
    height: moderateScale(90),
    padding: moderateScale(15),
    marginBottom: verticalScale(20),
    marginLeft: moderateScale(22),
    borderRadius: moderateScale(15),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#d7e8f4",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  babyGuideLogo: {
    width: moderateScale(45),
    height: moderateScale(40),
    marginBottom: verticalScale(8),
  },
  submitButton: {
    height: moderateScale(40),
    backgroundColor: "#2c709e",
    borderRadius: moderateScale(10),
    marginTop: moderateScale(90),
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: moderateScale(120),
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: moderateScale("100%"),
  },
  logo: {
    width: moderateScale(188),
    height: moderateScale(50),
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    margin: moderateScale(10),
    marginTop: verticalScale(50),
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    margin: moderateScale(10),
    backgroundColor: "#fff",
    borderRadius: moderateScale(25),
    paddingHorizontal: moderateScale(12),
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  searchBar: {
    height: moderateScale(38),
    borderRadius: moderateScale(25),
    paddingHorizontal: moderateScale(12),
    paddingTop: verticalScale(8),
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },
  tabs: {
    height: moderateScale("20%"),
    flexDirection: "row",
    justifyContent: "flex-start",
    marginLeft: moderateScale(20),
    width: moderateScale("100%"),
    paddingTop: verticalScale(5),
    borderRadius: moderateScale(20),
    color: "#d7e8f4",
  },
  userName: {
    marginLeft: moderateScale(20),
    fontSize: moderateScale(25),
    flex: 1,
    color: "#032757",
    fontWeight: "bold",
  },
  userText: {
    marginLeft: moderateScale(20),
    fontSize: moderateScale(15),
    flex: 1,
    color: "#032757",
    fontWeight: "bold",
  },
  fileInfo: {
    marginTop: verticalScale(20),
    fontSize: moderateScale(16),
  },
  
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(250, 250, 250, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    width: '88%',
    borderRadius: 32,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.32,
    shadowRadius: 16,
    elevation: 16,
    position: 'relative',
  },
  modalGradient: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: moderateScale(40),
    paddingHorizontal: moderateScale(24),
    borderRadius: 32,
    position: 'relative',
  },
  closeIconContainer: {
    position: 'absolute',
    top: moderateScale(16),
    right: moderateScale(16),
    zIndex: 2,
  },
  closeCircle: {
    backgroundColor: '#e3f0fc',
    borderRadius: 20,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },
  modalLogo: {
    width: moderateScale(90),
    height: moderateScale(48),
    marginBottom: moderateScale(16),
    marginTop: moderateScale(12),
  },
  modalTextTitle: {
    textAlign: 'center',
    fontSize: moderateScale(28),
    color: '#174684',
    fontWeight: 'bold',
    marginBottom: moderateScale(8),
    marginTop: moderateScale(6),
    letterSpacing: 0.5,
  },
  modalDivider: {
    width: '40%',
    height: 2,
    backgroundColor: '#d7e8f4',
    borderRadius: 1,
    marginVertical: moderateScale(10),
  },
  modalTextSubtitle: {
    textAlign: 'center',
    fontSize: moderateScale(20),
    color: '#174684',
    fontWeight: '600',
    marginBottom: moderateScale(6),
  },
  modalTextSecondary: {
    textAlign: 'center',
    fontSize: moderateScale(15),
    color: '#2c709e',
    marginBottom: moderateScale(18),
    marginTop: moderateScale(2),
  },
  continueButton: {
    width: '70%',
    borderRadius: 24,
    overflow: 'hidden',
    marginTop: moderateScale(8),
  },
  continueButtonGradient: {
    paddingVertical: moderateScale(12),
    borderRadius: 24,
    alignItems: 'center',
  },
  continueButtonText: {
    color: '#fff',
    fontSize: moderateScale(18),
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  icon: {
    marginRight: moderateScale(8),
  },
  chatbotButton: {
    position: 'absolute',
    bottom: 80,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#4c8bf5',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 8,
    zIndex: 100,
  },
  chatbotIcon: {
    width: 60,
    height: 60,
    borderRadius:30,

    
  },
});

export default Home;
