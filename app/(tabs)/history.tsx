import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Calendar, CircleCheck as CheckCircle, Circle as XCircle, Clock } from 'lucide-react-native';
import { useMedicationStore } from '@/store/medicationStore';

export default function HistoryScreen() {
  const { medications, patients } = useMedicationStore();

  const getPatientName = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    return patient ? patient.name : 'Unbekannter Patient';
  };

  const calculateStats = () => {
    const totalMedications = medications.length;
    const takenToday = medications.filter(med => med.takenToday).length;
    const completionRate = totalMedications > 0 ? (takenToday / totalMedications) * 100 : 0;
    
    return {
      totalMedications,
      takenToday,
      missedToday: totalMedications - takenToday,
      completionRate: Math.round(completionRate),
    };
  };

  const stats = calculateStats();

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.header}>
        <Text style={styles.title}>Verlauf & Statistiken</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Today's Stats */}
        <View style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>📊 Heute</Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <CheckCircle size={32} color="#10b981" />
              <Text style={styles.statNumber}>{stats.takenToday}</Text>
              <Text style={styles.statLabel}>Eingenommen</Text>
            </View>
            
            <View style={styles.statCard}>
              <XCircle size={32} color="#ef4444" />
              <Text style={styles.statNumber}>{stats.missedToday}</Text>
              <Text style={styles.statLabel}>Verpasst</Text>
            </View>
            
            <View style={styles.statCard}>
              <Calendar size={32} color="#2563eb" />
              <Text style={styles.statNumber}>{stats.completionRate}%</Text>
              <Text style={styles.statLabel}>Erfolgsquote</Text>
            </View>
          </View>
        </View>

        {/* Medication List */}
        <View style={styles.medicationsContainer}>
          <Text style={styles.sectionTitle}>💊 Alle Medikamente</Text>
          
          {medications.length === 0 ? (
            <View style={styles.emptyState}>
              <Calendar size={64} color="#9ca3af" />
              <Text style={styles.emptyTitle}>Kein Verlauf</Text>
              <Text style={styles.emptySubtitle}>
                Fügen Sie Medikamente hinzu, um den Verlauf zu sehen
              </Text>
            </View>
          ) : (
            medications.map((medication) => (
              <View key={medication.id} style={styles.historyCard}>
                <View style={styles.historyHeader}>
                  <Text style={styles.historyMedName}>{medication.name}</Text>
                  <Text style={styles.historyPatient}>
                    {getPatientName(medication.patientId)}
                  </Text>
                </View>
                
                <View style={styles.historyDetails}>
                  <Text style={styles.historyDosage}>{medication.dosage}</Text>
                  <View style={styles.historyTimes}>
                    {medication.times.map((time, index) => (
                      <View key={index} style={styles.historyTimeChip}>
                        <Clock size={12} color="#6b7280" />
                        <Text style={styles.historyTimeText}>{time}</Text>
                      </View>
                    ))}
                  </View>
                </View>
                
                <View style={styles.historyStatus}>
                  {medication.takenToday ? (
                    <View style={styles.takenStatus}>
                      <CheckCircle size={20} color="#10b981" />
                      <Text style={styles.takenStatusText}>Heute eingenommen</Text>
                    </View>
                  ) : (
                    <View style={styles.missedStatus}>
                      <XCircle size={20} color="#ef4444" />
                      <Text style={styles.missedStatusText}>Noch nicht eingenommen</Text>
                    </View>
                  )}
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 24,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1f2937',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  statsContainer: {
    marginBottom: 32,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1f2937',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
  medicationsContainer: {
    marginBottom: 32,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f2937',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  historyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  historyMedName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  historyPatient: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  historyDetails: {
    marginBottom: 12,
  },
  historyDosage: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  historyTimes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  historyTimeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginRight: 8,
    marginBottom: 4,
  },
  historyTimeText: {
    fontSize: 12,
    color: '#6b7280',
    marginLeft: 4,
  },
  historyStatus: {
    alignItems: 'flex-end',
  },
  takenStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ecfdf5',
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  takenStatusText: {
    fontSize: 14,
    color: '#10b981',
    fontWeight: '600',
    marginLeft: 6,
  },
  missedStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef2f2',
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  missedStatusText: {
    fontSize: 14,
    color: '#ef4444',
    fontWeight: '600',
    marginLeft: 6,
  },
});