import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
} from 'react-native';
import CourseCard from '../Components/CourseCard';

// Reference: National Research Council (2012). Education for Life and Work

interface CoursesScreenProps {
  onAddToQuote: (name: string, price: number) => void;
}

export default function CoursesScreen({ onAddToQuote }: CoursesScreenProps) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>All Courses</Text>
        <Text style={styles.sectionSubtitle}>
          Browse our comprehensive training programs
        </Text>
      </View>

      {/* Six-Month Programs */}
      <Text style={styles.categoryTitle}>Six-Month Programs</Text>
      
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

      <CourseCard
        icon="Life Skills"
        name="Life Skills"
        duration="6-month program"
        price={1500}
        onAddToQuote={onAddToQuote}
      />

      {/* Six-Week Courses */}
      <Text style={styles.categoryTitle}>Six-Week Courses</Text>

      <CourseCard
        icon="Child Care"
        name="Child Minding"
        duration="6-week course"
        price={750}
        onAddToQuote={onAddToQuote}
      />

      <CourseCard
        icon="Cooking"
        name="Cooking"
        duration="6-week course"
        price={750}
        onAddToQuote={onAddToQuote}
      />

      <CourseCard
        icon="Garden Care"
        name="Garden Maintenance"
        duration="6-week course"
        price={750}
        onAddToQuote={onAddToQuote}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  sectionHeader: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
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
  categoryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginTop: 20,
    marginBottom: 15,
  },
});