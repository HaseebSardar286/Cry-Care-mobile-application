import {
  StyleSheet,
  TextInput,
  View,
  FlatList,
  TouchableOpacity,
  Text,
} from "react-native";
import React, { useState, useContext, useEffect, useRef } from "react";
import { AuthContext } from "../context/authContext";
import { moderateScale, verticalScale } from "react-native-size-matters";
import Icon from "react-native-vector-icons/Ionicons";
import { Animated } from 'react-native';

const Search = ({ navigation }) => {
  const [state] = useContext(AuthContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const searchInputRef = useRef(null);

  const popularSearches = [
    "UpdateProfile",
    "History",
    "About",
    "Account",
    "UserInfo",
    "TermOfUse",
    "PrivacyPolicy",
    "ContactUs",
    "Chat",
    "Recording",
  ];

  useEffect(() => {
    // Focus the search input when the component mounts
    searchInputRef.current.focus();
  }, []);

  const handleSearch = (screen) => {
    navigation.navigate(screen);
    setSearchQuery("");
    setSuggestions([]);

    // Update recent searches
    setRecentSearches((prevSearches) => {
      const filteredSearches = prevSearches.filter((item) => item !== screen);
      const newSearches = [screen, ...filteredSearches].slice(0, 5);
      return newSearches;
    });
  };

  const handleChange = (query) => {
    setSearchQuery(query);
    const filteredSuggestions = popularSearches.filter((screen) =>
      screen.toLowerCase().includes(query.toLowerCase())
    );
    setSuggestions(filteredSuggestions);
  };

  const highlightMatch = (text, query) => {
    if (!query) return <Text>{text}</Text>;
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return <Text>{text}</Text>;
    return (
      <Text>
        {text.substring(0, idx)}
        <Text style={{ backgroundColor: '#ffe082', borderRadius: 3 }}>{text.substring(idx, idx + query.length)}</Text>
        {text.substring(idx + query.length)}
      </Text>
    );
  };

  const renderSearchItem = (item) => (
    <TouchableOpacity
      onPress={() => handleSearch(item)}
      style={styles.card}
      activeOpacity={0.8}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Icon name="search-outline" size={20} color="#174684" style={{ marginRight: 10 }} />
        {highlightMatch(item, searchQuery)}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#f4f8fb' }}>
      <View style={styles.searchContainer}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Icon name="arrow-back" size={24} color="#174684" />
        </TouchableOpacity>
        <TextInput
          ref={searchInputRef}
          style={styles.searchBar}
          placeholder="Search..."
          value={searchQuery}
          onChangeText={handleChange}
          onSubmitEditing={() => {
            const targetScreen =
              searchQuery.charAt(0).toUpperCase() + searchQuery.slice(1);
            if (popularSearches.includes(targetScreen)) {
              handleSearch(targetScreen);
            } else {
              alert("No matching screen found.");
            }
          }}
          placeholderTextColor="#b3c6e0"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => { setSearchQuery(''); setSuggestions([]); }}>
            <Icon name="close-circle" size={22} color="#b3c6e0" style={{ marginLeft: 5 }} />
          </TouchableOpacity>
        )}
      </View>

      {/* Suggestions List */}
      {searchQuery && suggestions.length > 0 && (
        <FlatList
          data={suggestions}
          keyExtractor={(item) => item}
          renderItem={({ item }) => renderSearchItem(item)}
          style={styles.suggestionList}
        />
      )}

      {/* Divider */}
      <View style={styles.divider} />

      {/* Recent Searches */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Recent Searches</Text>
        {recentSearches.length > 0 ? (
          <FlatList
            data={recentSearches}
            keyExtractor={(item) => item}
            renderItem={({ item }) => renderSearchItem(item)}
            style={styles.suggestionList}
          />
        ) : (
          <Text style={styles.noSearches}>No recent searches</Text>
        )}
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Popular Searches */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Popular Searches</Text>
        <FlatList
          data={popularSearches}
          keyExtractor={(item) => item}
          renderItem={({ item }) => renderSearchItem(item)}
          style={styles.suggestionList}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(35),
    margin: moderateScale(10),
    borderRadius: moderateScale(25),
    backgroundColor: "#fff",
    paddingHorizontal: moderateScale(10),
    shadowColor: '#174684',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  backButton: {
    paddingRight: moderateScale(10),
  },
  searchBar: {
    flex: 1,
    height: moderateScale(38),
    borderRadius: moderateScale(25),
    paddingHorizontal: moderateScale(12),
    backgroundColor: '#f4f8fb',
    color: '#174684',
    fontSize: moderateScale(15),
  },
  suggestionList: {
    maxHeight: verticalScale(200),
    marginTop: verticalScale(10),
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginVertical: 4,
    marginHorizontal: 2,
    padding: moderateScale(12),
    shadowColor: '#174684',
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 1,
  },
  suggestion: {
    padding: moderateScale(10),
    backgroundColor: "#f0f0f0",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  sectionContainer: {
    marginVertical: verticalScale(10),
    marginHorizontal: moderateScale(10),
  },
  sectionTitle: {
    fontWeight: "bold",
    fontSize: moderateScale(16),
    marginBottom: verticalScale(5),
    color: '#174684',
  },
  noSearches: {
    color: "#888",
    fontStyle: 'italic',
    marginLeft: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#e3eaf2',
    marginHorizontal: moderateScale(10),
    marginVertical: verticalScale(6),
    borderRadius: 1,
  },
});

export default Search;
