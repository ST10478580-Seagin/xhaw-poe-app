import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
} from 'react-native';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>About Empowering the Nation</Text>
      </View>

      <View style={styles.contentBox}>
        <Text style={styles.contentTitle}>Our Story</Text>
        <Text style={styles.contentText}>
          Empowering the Nation was established in 2022 to offer courses in
          Johannesburg and provide skills training for domestic workers and
          gardeners. Our mission is to help individuals become more marketable
          and increase their income potential through quality education.
        </Text>

        <Text style={styles.contentTitle}>Our Mission</Text>
        <Text style={styles.contentText}>
          To provide accessible, affordable, and quality skills training that
          empowers domestic workers and gardeners to improve their employability
          and create better opportunities for themselves and their families.
        </Text>

        <Text style={styles.contentTitle}>Our Vision</Text>
        <Text style={styles.contentText}>
          We envision a future where every domestic worker and gardener has
          access to quality training that enables them to build sustainable
          careers and improve their quality of life.
        </Text>

        <Text style={styles.contentTitle}>Our Values</Text>
        <Text style={styles.contentText}>
          • Empowerment through education{'\n'}
          • Accessible and affordable training{'\n'}
          • Quality instruction and support{'\n'}
          • Respect and dignity for all learners{'\n'}
          • Community development and growth
        </Text>
      </View>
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
    marginBottom: 20,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2563eb',
    textAlign: 'center',
  },
  contentBox: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  contentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563eb',
    marginTop: 15,
    marginBottom: 10,
  },
  contentText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#475569',
  },
});