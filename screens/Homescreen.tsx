import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import CourseCard from '../Components/CourseCard';

// Reference: Lawson, K. (2016). New Employee Orientation Training

interface HomeScreenProps {
  navigation: any;
  onAddToQuote: (name: string, price: number) => void;
}

export default function HomeScreen({ navigation, onAddToQuote }: HomeScreenProps) {
  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>
          Upskilling Domestic Workers and Gardeners
        </Text>
        <Text style={styles.heroSubtitle}>Building Careers, Empowering Lives</Text>
        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={() => navigation('courses')}
        >
          <Text style={styles.btnText}>Browse Courses</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.btnSecondary}
          onPress={() => navigation('about')}
        >
          <Text style={styles.btnText}>Our Story</Text>
        </TouchableOpacity>
      </View>

      {/* Featured Courses Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Courses</Text>
          <Text style={styles.sectionSubtitle}>
            Explore our most popular training programs
          </Text>
        </View>

        <CourseCard
          icon="First Aid"
          name="First Aid"
          duration="6-month program"
          price={1500}
          onAddToQuote={onAddToQuote}
        />

        <CourseCard
          icon="Sewing"
          name="Sewing"
          duration="6-month program"
          price={1500}
          onAddToQuote={onAddToQuote}
        />

        <CourseCard
          icon="Landscaping"
          name="Landscaping"
          duration="6-month program"
          price={1500}
          onAddToQuote={onAddToQuote}
        />
      </View>

      {/* Statistics Section */}
      <View style={styles.statsSection}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>500+</Text>
          <Text style={styles.statLabel}>Graduates</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>7</Text>
          <Text style={styles.statLabel}>Courses</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>96%</Text>
          <Text style={styles.statLabel}>Satisfaction</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  hero: {
    backgroundColor: '#2563eb',
    padding: 40,
    alignItems: 'center',
  },
  heroTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  heroSubtitle: {
    color: 'white',
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  btnPrimary: {
    backgroundColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginBottom: 10,
    width: '80%',
    alignItems: 'center',
  },
  btnSecondary: {
    backgroundColor: '#10b981',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    width: '80%',
    alignItems: 'center',
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  section: {
    padding: 20,
  },
  sectionHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  statsSection: {
    backgroundColor: '#f3f4f6',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  statCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    minWidth: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 5,
  },
});