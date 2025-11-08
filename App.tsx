import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';

// Import screens
import HomeScreen from './screens/Homescreen';
import CoursesScreen from './screens/CoursesScreen';
import AboutScreen from './screens/AboutScreen';
import ContactScreen from './screens/ContactScreen';

// Import components
import Navigation from './Components/Navigation';
import QuoteSidebar from './Components/QuoteSidebar';

// Course interface
interface Course {
  name: string;
  price: number;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCourses, setSelectedCourses] = useState<Course[]>([]);
  const [showQuote, setShowQuote] = useState(false);

  // Add course to quote
  const addToQuote = (name: string, price: number) => {
    const exists = selectedCourses.find(c => c.name === name);
    if (exists) {
      Alert.alert('Already Added', 'This course is already in your quote');
      return;
    }
    setSelectedCourses([...selectedCourses, { name, price }]);
    Alert.alert('Success', `${name} added to quote!`);
  };

  // Remove course from quote
  const removeFromQuote = (name: string) => {
    setSelectedCourses(selectedCourses.filter(c => c.name !== name));
  };

  // Navigate to different pages
  const navigate = (page: string) => {
    setCurrentPage(page);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2563eb" />
      
      {/* Navigation Bar */}
      <Navigation currentPage={currentPage} onNavigate={navigate} />

      {/* Quote Toggle Button */}
      <TouchableOpacity
        style={styles.quoteToggle}
        onPress={() => setShowQuote(true)}
      >
        <Text style={styles.quoteToggleText}>
          Quote ({selectedCourses.length})
        </Text>
      </TouchableOpacity>

      {/* Screen Content */}
      <View style={styles.content}>
        {currentPage === 'home' && (
          <HomeScreen navigation={navigate} onAddToQuote={addToQuote} />
        )}
        {currentPage === 'courses' && (
          <CoursesScreen onAddToQuote={addToQuote} />
        )}
        {currentPage === 'about' && <AboutScreen />}
        {currentPage === 'contact' && <ContactScreen />}
      </View>

      {/* Quote Sidebar */}
      <QuoteSidebar
        visible={showQuote}
        courses={selectedCourses}
        onClose={() => setShowQuote(false)}
        onRemove={removeFromQuote}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
  quoteToggle: {
    position: 'absolute',
    right: 0,
    top: '50%',
    backgroundColor: '#2563eb',
    padding: 15,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    zIndex: 99,
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  quoteToggleText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
});