import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useMedicationStore } from '@/store/medicationStore';

export default function MedicationScreen() {
  const { medications, markAsTaken, snoozeReminder } = useMedicationStore();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const getNextMedication = () => {
    const now = new Date();
    const currentTimeString = now.toTimeString().slice(0, 5);
    
    return medications.find(med => 
      med.times.some(time => time >= currentTimeString && !med.taken)
    );
  };

  const nextMed = getNextMedication();

  const handleConfirmTaken = (medicationId: string) => {
    markAsTaken(medicationId);
    Alert.alert('Confirmed', 'Medication marked as taken');
  };

  const handleSnooze = (medicationId: string) => {
    snoozeReminder(medicationId);
    Alert.alert('Snoozed', 'Reminder snoozed for 15 minutes');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="menu" size={24} color="#fff" />
        <Text style={styles.headerTitle}>Medication Reminder</Text>
      </View>

      <ScrollView style={styles.content}>
        {nextMed ? (
          <View style={styles.nextMedicationCard}>
            <Text style={styles.nextMedicationTitle}>Next Medication</Text>
            
            <View style={styles.pillContainer}>
              <View style={styles.pill} />
            </View>

            <Text style={styles.medicationName}>{nextMed.name}</Text>
            <Text style={styles.medicationDetails}>
              {nextMed.dosage} • Take with food
            </Text>

            <TouchableOpacity 
              style={styles.confirmButton}
              onPress={() => handleConfirmTaken(nextMed.id)}
            >
              <Ionicons name="checkmark" size={20} color="#fff" />
              <Text style={styles.confirmButtonText}>Confirm Taken</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.snoozeButton}
              onPress={() => handleSnooze(nextMed.id)}
            >
              <Ionicons name="time" size={20} color="#fff" />
              <Text style={styles.snoozeButtonText}>Snooze</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.noMedicationCard}>
            <Text style={styles.noMedicationText}>No upcoming medications</Text>
          </View>
        )}

        <View style={styles.todaySection}>
          <Text style={styles.sectionTitle}>Today</Text>
          {medications.map((medication) => (
            <View key={medication.id} style={styles.medicationItem}>
              <View style={styles.medicationIcon}>
                <Ionicons 
                  name={medication.taken ? "checkmark-circle" : "ellipse-outline"} 
                  size={24} 
                  color={medication.taken ? "#00D4AA" : "#666"} 
                />
              </View>
              <View style={styles.medicationInfo}>
                <Text style={styles.medicationItemName}>{medication.name}</Text>
                <Text style={styles.medicationTime}>{medication.times[0]}</Text>
              </View>
              {medication.taken && (
                <Ionicons name="checkmark" size={20} color="#00D4AA" />
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  nextMedicationCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  nextMedicationTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 20,
  },
  pillContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#3a3a3a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  pill: {
    width: 40,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#00D4AA',
  },
  medicationName: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  medicationDetails: {
    color: '#999',
    fontSize: 14,
    marginBottom: 24,
  },
  confirmButton: {
    backgroundColor: '#00D4AA',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 24,
    marginBottom: 12,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  snoozeButton: {
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#444',
  },
  snoozeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  noMedicationCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  noMedicationText: {
    color: '#999',
    fontSize: 16,
  },
  todaySection: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  medicationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  medicationIcon: {
    marginRight: 12,
  },
  medicationInfo: {
    flex: 1,
  },
  medicationItemName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  medicationTime: {
    color: '#999',
    fontSize: 14,
  },
});