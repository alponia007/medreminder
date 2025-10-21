import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { ArrowLeft, Users, BarChart3, TrendingUp } from 'lucide-react-native';
import { useMedicationStore } from '@/store/medicationStore';

export default function ReportsScreen() {
  const { patients, medications } = useMedicationStore();

  const getPatientStats = () => {
    return patients.map(patient => {
      const patientMeds = medications.filter(med => med.patientId === patient.id);
      const takenToday = patientMeds.filter(med => med.takenToday).length;
      const totalToday = patientMeds.length;
      
      return {
        ...patient,
        totalMedications: totalToday,
        takenToday,
        adherenceRate: totalToday > 0 ? Math.round((takenToday / totalToday) * 100) : 0,
      };
    });
  };

  const patientStats = getPatientStats();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <ArrowLeft size={24} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Caregiver Dashboard</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>Managed Patients</Text>
        
        {patientStats.map((patient) => (
          <View key={patient.id} style={styles.patientCard}>
            <View style={styles.patientHeader}>
              <View style={styles.avatarContainer}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {patient.name.split(' ').map(n => n[0]).join('')}
                  </Text>
                </View>
                <View style={styles.patientInfo}>
                  <Text style={styles.patientName}>{patient.name}</Text>
                  <Text style={styles.patientStatus}>
                    All medications taken today
                  </Text>
                </View>
              </View>
              <View style={styles.adherenceIndicator}>
                <Text style={styles.adherenceText}>{patient.adherenceRate}%</Text>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Overview</Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Users size={32} color="#00D4AA" />
              <Text style={styles.statNumber}>{patients.length}</Text>
              <Text style={styles.statLabel}>Patients</Text>
            </View>
            
            <View style={styles.statCard}>
              <BarChart3 size={32} color="#00D4AA" />
              <Text style={styles.statNumber}>
                {medications.filter(m => m.takenToday).length}
              </Text>
              <Text style={styles.statLabel}>Taken Today</Text>
            </View>
            
            <View style={styles.statCard}>
              <TrendingUp size={32} color="#00D4AA" />
              <Text style={styles.statNumber}>95%</Text>
              <Text style={styles.statLabel}>Adherence</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <View style={styles.navItem}>
          <View style={[styles.navIcon, styles.activeNavIcon]} />
          <Text style={[styles.navText, styles.activeNavText]}>Patients</Text>
        </View>
        <View style={styles.navItem}>
          <View style={styles.navIcon} />
          <Text style={styles.navText}>Reports</Text>
        </View>
        <View style={styles.navItem}>
          <View style={styles.navIcon} />
          <Text style={styles.navText}>Settings</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#2a2a2a',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
    marginTop: 24,
    marginBottom: 16,
  },
  patientCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  patientHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#00D4AA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  patientStatus: {
    fontSize: 14,
    color: '#9ca3af',
  },
  adherenceIndicator: {
    backgroundColor: '#00D4AA',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  adherenceText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  statsSection: {
    marginTop: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#2a2a2a',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderTopWidth: 1,
    borderTopColor: '#404040',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
  },
  navIcon: {
    width: 24,
    height: 24,
    backgroundColor: '#404040',
    borderRadius: 4,
    marginBottom: 4,
  },
  activeNavIcon: {
    backgroundColor: '#00D4AA',
  },
  navText: {
    fontSize: 12,
    color: '#9ca3af',
  },
  activeNavText: {
    color: '#00D4AA',
  },
});