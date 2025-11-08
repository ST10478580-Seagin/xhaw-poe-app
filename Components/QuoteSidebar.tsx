import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

// Reference: Rodden, M. R. (2012). Executive Perceptions of Top 10 Soft Skills

interface Course {
  name: string;
  price: number;
}

interface QuoteSidebarProps {
  visible: boolean;
  courses: Course[];
  onClose: () => void;
  onRemove: (name: string) => void;
}

export default function QuoteSidebar({
  visible,
  courses,
  onClose,
  onRemove,
}: QuoteSidebarProps) {
  // Calculate discount percentage based on course count
  const calculateDiscount = () => {
    const count = courses.length;
    if (count >= 4) return 15;
    if (count === 3) return 10;
    if (count === 2) return 5;
    return 0;
  };

  // Calculate totals
  const subtotal = courses.reduce((sum, course) => sum + course.price, 0);
  const discountPercent = calculateDiscount();
  const discountAmount = Math.round(subtotal * discountPercent / 100);
  const total = subtotal - discountAmount;

  const handleSubmit = () => {
    if (courses.length === 0) {
      Alert.alert('Error', 'Please add at least one course to your quote');
      return;
    }
    const refNumber = 'ETN-2024-' + Math.floor(Math.random() * 9999);
    Alert.alert(
      'Quote Submitted',
      `Thank you for your quote request!\n\nYour reference number is: ${refNumber}\n\nWe will contact you within 24 hours.`,
      [{ text: 'OK', onPress: onClose }]
    );
  };

  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <View style={styles.sidebar}>
        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <Text style={styles.closeBtnText}>Close ✕</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Your Quote</Text>

        <ScrollView style={styles.coursesContainer}>
          {courses.length === 0 ? (
            <Text style={styles.noCourses}>No courses selected</Text>
          ) : (
            courses.map((course, index) => (
              <View key={index} style={styles.courseItem}>
                <View style={styles.courseInfo}>
                  <Text style={styles.courseName}>{course.name}</Text>
                  <Text style={styles.coursePrice}>R{course.price}</Text>
                </View>
                <TouchableOpacity onPress={() => onRemove(course.name)}>
                  <Text style={styles.removeBtn}>✕</Text>
                </TouchableOpacity>
              </View>
            ))
          )}
        </ScrollView>

        <View style={styles.totalSection}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal:</Text>
            <Text style={styles.totalValue}>R{subtotal}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>
              Discount ({discountPercent}%):
            </Text>
            <Text style={styles.totalValue}>-R{discountAmount}</Text>
          </View>
          <View style={[styles.totalRow, styles.totalRowFinal]}>
            <Text style={styles.totalLabelFinal}>Total:</Text>
            <Text style={styles.totalValueFinal}>R{total}</Text>
          </View>

          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitBtnText}>Request Quote</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 999,
  },
  sidebar: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 300,
    backgroundColor: 'white',
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
  closeBtn: {
    alignSelf: 'flex-end',
    marginBottom: 10,
  },
  closeBtnText: {
    color: '#ef4444',
    fontWeight: 'bold',
    fontSize: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#eff6ff',
    paddingBottom: 10,
  },
  coursesContainer: {
    flex: 1,
    marginBottom: 15,
  },
  noCourses: {
    color: '#94a3b8',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 20,
  },
  courseItem: {
    backgroundColor: '#f3f4f6',
    padding: 12,
    borderRadius: 6,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  courseInfo: {
    flex: 1,
  },
  courseName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
  coursePrice: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  removeBtn: {
    color: '#ef4444',
    fontWeight: 'bold',
    fontSize: 18,
    paddingHorizontal: 10,
  },
  totalSection: {
    borderTopWidth: 2,
    borderTopColor: '#2563eb',
    paddingTop: 15,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  totalLabel: {
    fontSize: 14,
    color: '#475569',
  },
  totalValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
  totalRowFinal: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  totalLabelFinal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  totalValueFinal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  submitBtn: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  submitBtnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});