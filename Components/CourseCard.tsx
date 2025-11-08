import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';

interface CourseCardProps {
  icon: string;
  name: string;
  duration: string;
  price: number;
  onAddToQuote: (name: string, price: number) => void;
}

export default function CourseCard({
  icon,
  name,
  duration,
  price,
  onAddToQuote,
}: CourseCardProps) {
  return (
    <View style={styles.courseCard}>
      <Text style={styles.courseIcon}>{icon}</Text>
      <Text style={styles.courseName}>{name}</Text>
      <Text style={styles.courseDuration}>{duration}</Text>
      <Text style={styles.coursePrice}>R{price}</Text>
      <TouchableOpacity
        style={styles.btn}
        onPress={() => onAddToQuote(name, price)}
      >
        <Text style={styles.btnText}>Add to Quote</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  courseCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  courseIcon: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563eb',
    backgroundColor: '#eff6ff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    minWidth: 120,
    textAlign: 'center',
  },
  courseName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 5,
  },
  courseDuration: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 10,
  },
  coursePrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#10b981',
    marginBottom: 15,
  },
  btn: {
    backgroundColor: '#2563eb',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});