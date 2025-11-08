import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';

export default function ContactScreen() {
  const makeCall = () => {
    Linking.openURL('tel:0111234567');
  };

  const sendEmail = () => {
    Linking.openURL('mailto:info@empoweringthenation.co.za');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Contact Us</Text>
        <Text style={styles.sectionSubtitle}>
          Get in touch with our team
        </Text>
      </View>

      <View style={styles.contentBox}>
        <View style={styles.contactItem}>
          <Text style={styles.contactLabel}>Phone:</Text>
          <TouchableOpacity onPress={makeCall}>
            <Text style={styles.contactValue}>(011) 123-4567</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.contactItem}>
          <Text style={styles.contactLabel}>Email:</Text>
          <TouchableOpacity onPress={sendEmail}>
            <Text style={styles.contactValue}>
              info@empoweringthenation.co.za
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.contactItem}>
          <Text style={styles.contactLabel}>Address:</Text>
          <Text style={styles.contactValue}>
            123 Training Street{'\n'}
            Johannesburg, 2000{'\n'}
            South Africa
          </Text>
        </View>

        <View style={styles.contactItem}>
          <Text style={styles.contactLabel}>Office Hours:</Text>
          <Text style={styles.contactValue}>
            Monday - Friday: 8:00 AM - 5:00 PM{'\n'}
            Saturday: 9:00 AM - 1:00 PM{'\n'}
            Sunday: Closed
          </Text>
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Get a Quote</Text>
        <Text style={styles.infoText}>
          Browse our courses and use the quote feature to get a personalized
          price for your training needs. We'll contact you within 24 hours with
          more information.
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
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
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
  contactItem: {
    marginBottom: 20,
  },
  contactLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 5,
  },
  contactValue: {
    fontSize: 14,
    color: '#2563eb',
    lineHeight: 20,
  },
  infoBox: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#2563eb',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
});