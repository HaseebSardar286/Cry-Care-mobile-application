import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Easing,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';

const COHERE_API_KEY = 'p6daHGXxxHoSlgHKHaLWYdcYAW8ynfzf6OFIdYp9';

const ChatBot = () => {
  const navigation = useNavigation();
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hi! I am your AI assistant. How can I help you today?', sender: 'bot' },
  ]);
  const [input, setInput] = useState('');
  const flatListRef = useRef();

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { id: Date.now().toString(), text: input, sender: 'user' };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    flatListRef.current?.scrollToEnd({ animated: true });

    // Show loading message
    const loadingMsg = { id: (Date.now() + 1).toString(), text: 'Typing...', sender: 'bot', loading: true };
    setMessages((prev) => [...prev, loadingMsg]);

    try {
      const response = await axios.post(
        'https://api.cohere.ai/v1/chat',
        {
          message: userMsg.text,
          model: 'command',
          chat_history: [
            {
              role: 'SYSTEM',
              message:
                'You are CryCare, a helpful assistant for new parents. You answer questions about baby care, health, feeding, sleep, and how to use the CryCare app. If asked about features, explain the app can record baby cries, provide care guides, remedies, and more.',
            },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${COHERE_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );
      let aiText = response.data.text || 'Sorry, I could not understand.';
      setMessages((prev) => [
        ...prev.filter((m) => !m.loading),
        { id: (Date.now() + 2).toString(), text: aiText, sender: 'bot' },
      ]);
      flatListRef.current?.scrollToEnd({ animated: true });
    } catch (error) {
      console.log(error.response?.data || error.message);
      setMessages((prev) => [
        ...prev.filter((m) => !m.loading),
        { id: (Date.now() + 2).toString(), text: 'Sorry, I could not get a response from the AI.', sender: 'bot' },
      ]);
    }
  };

  const renderItem = ({ item }) => (
    <View
      style={[
        styles.messageBubble,
        item.sender === 'user' ? styles.userBubble : styles.botBubble,
        item.loading && styles.loadingBubble,
      ]}
    >
      <Text style={item.sender === 'user' ? styles.userText : styles.botText}>{item.text}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrow-back" size={24} color="#174684" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>CryCare Assistant</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Chat Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.chatArea}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      {/* Input Area */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={80}
      >
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor="#b0c4d6"
            value={input}
            onChangeText={setInput}
            onSubmitEditing={sendMessage}
            returnKeyType="send"
          />
          <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
            <Icon name="send" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef4fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: verticalScale(40),
    paddingBottom: verticalScale(12),
    paddingHorizontal: moderateScale(16),
    backgroundColor: '#d2e9ff',
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  backBtn: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: moderateScale(18),
    fontWeight: '600',
    color: '#174684',
  },
  chatArea: {
    padding: moderateScale(12),
    paddingBottom: 0,
  },
  messageBubble: {
    maxWidth: '80%',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginVertical: 5,
  },
  userBubble: {
    backgroundColor: '#4c8bf5',
    alignSelf: 'flex-end',
    borderBottomRightRadius: 6,
  },
  botBubble: {
    backgroundColor: '#ffffff',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 6,
    borderWidth: 1,
    borderColor: '#dbe4ee',
  },
  loadingBubble: {
    backgroundColor: '#f5f5f5',
    borderStyle: 'dashed',
  },
  userText: {
    color: '#ffffff',
    fontSize: moderateScale(15),
  },
  botText: {
    color: '#174684',
    fontSize: moderateScale(15),
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: moderateScale(10),
    backgroundColor: '#d2e9ff',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
  },
  input: {
    flex: 1,
    height: moderateScale(42),
    backgroundColor: '#ffffff',
    borderRadius: 22,
    paddingHorizontal: 16,
    color: '#174684',
    fontSize: moderateScale(15),
    borderWidth: 1,
    borderColor: '#cfe1f2',
    marginRight: 8,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#4c8bf5',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ChatBot;
