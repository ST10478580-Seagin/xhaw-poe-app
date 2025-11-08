import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  return (
    <View style={styles.navbar}>
      <Text style={styles.logo}>Empowering the Nation</Text>
      <View style={styles.navLinks}>
        <TouchableOpacity onPress={() => onNavigate('home')}>
          <Text style={[
            styles.navLink,
            currentPage === 'home' && styles.navLinkActive
          ]}>
            Home
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onNavigate('courses')}>
          <Text style={[
            styles.navLink,
            currentPage === 'courses' && styles.navLinkActive
          ]}>
            Courses
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onNavigate('about')}>
          <Text style={[
            styles.navLink,
            currentPage === 'about' && styles.navLinkActive
          ]}>
            About
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onNavigate('contact')}>
          <Text style={[
            styles.navLink,
            currentPage === 'contact' && styles.navLinkActive
          ]}>
            Contact
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    backgroundColor: '#2563eb',
    padding: 15,
    paddingTop: 10,
  },
  logo: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  navLinks: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  navLink: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  navLinkActive: {
    borderBottomWidth: 2,
    borderBottomColor: 'white',
  },
});