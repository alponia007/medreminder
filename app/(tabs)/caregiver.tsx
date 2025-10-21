import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Users, Plus, CreditCard as Edit3, Trash2, Calendar, Clock, CircleCheck as CheckCircle, Circle as XCircle, Lock, QrCode, Check } from 'lucide-react-native';
import { useMedicationStore } from '@/store/medicationStore';
import { AddMedicationModal } from '@/components/AddMedicationModal';
import { QRScanner } from '@/components/QRScanner';

export default function CaregiverMode() {
  const { patients, medications, addPatient, addMedication, removeMedication } = useMedicationStore();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showAddMedication, setShowAddMedication] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState<string>('');
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [showAddPatientModal, setShowAddPatientModal] = useState(false);
  const [newPatientName, setNewPatientName] = useState('');

  const handleLogin = () => {
    if (password === 'admin123') { // Simple demo password
      setIsAuthenticated(true);
    } else {
      Alert.alert('Fehler', 'Falsches Passwort');
    }
  };

  const handleAddPatient = () => {
    setShowAddPatientModal(true);
  };

  const handleSavePatient = () => {
    if (newPatientName.trim()) {
      addPatient(newPatientName.trim());
    }
  };

  const getMedicationsForPatient = (patientId: string) => {
    return medications.filter(med => med.patientId === patientId);
  };

  const getPatientStatus = (patientId: string) => {
    const patientMeds = getMedicationsForPatient(patientId);
    const totalToday = patientMeds.length;
    const takenToday = patientMeds.filter(med => med.takenToday).length;
    
    return { totalToday, takenToday };
  };

  const handleQRScan = (data: string) => {
    try {
      const medicationData = JSON.parse(data);
      if (medicationData.type === 'medication' && selectedPatientId) {
        const newMedication = {
          patientId: selectedPatientId,
          name: medicationData.name,
          dosage: medicationData.dosage,
          times: medicationData.times || ['08:00'],
          startDate: new Date(),
        };
        
        addMedication(newMedication);
        Alert.alert(
          'Erfolg! 🎉',
          `${medicationData.name} wurde hinzugefügt.`
        );
      } else {
        Alert.alert(
          'QR-Code Information',
          `Gescannter Inhalt: ${data}`
        );
      }
    } catch (error) {
      Alert.alert(
        'QR-Code gescannt',
        `Inhalt: ${data}`
      );
    }
  };
  if (!isAuthenticated) {
    return (
      <View style={styles.loginContainer}>
        <StatusBar style="dark" />
        <View style={styles.loginCard}>
          <View style={styles.lockIcon}>
            <Lock size={48} color="#2563eb" />
          </View>
          <Text style={styles.loginTitle}>Betreuer-Zugang</Text>
          <Text style={styles.loginSubtitle}>
            Passwort eingeben für erweiterte Funktionen
          </Text>
          
          <TextInput
            style={styles.passwordInput}
            placeholder="Passwort eingeben"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
          />
          
          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Anmelden</Text>
          </TouchableOpacity>
          
          <Text style={styles.demoHint}>Demo-Passwort: admin123</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.header}>
        <Text style={styles.title}>Betreuer-Dashboard</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity 
            style={styles.qrButton} 
            onPress={() => setShowQRScanner(true)}
          >
            <QrCode size={20} color="#2563eb" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.addButton} onPress={handleAddPatient}>
            <Plus size={20} color="#ffffff" />
            <Text style={styles.addButtonText}>Patient</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {patients.length === 0 ? (
          <View style={styles.emptyState}>
            <Users size={64} color="#9ca3af" />
            <Text style={styles.emptyTitle}>Keine Patienten</Text>
            <Text style={styles.emptySubtitle}>
              Fügen Sie einen Patienten hinzu, um zu beginnen
            </Text>
          </View>
        ) : (
          patients.map((patient) => {
            const status = getPatientStatus(patient.id);
            const patientMeds = getMedicationsForPatient(patient.id);
            
            return (
              <View key={patient.id} style={styles.patientCard}>
                <View style={styles.patientHeader}>
                  <Text style={styles.patientName}>{patient.name}</Text>
                  <View style={styles.statusBadge}>
                    {status.takenToday === status.totalToday ? (
                      <CheckCircle size={20} color="#10b981" />
                    ) : (
                      <XCircle size={20} color="#ef4444" />
                    )}
                    <Text style={[
                      styles.statusText,
                      status.takenToday === status.totalToday ? styles.statusComplete : styles.statusIncomplete
                    ]}>
                      {status.takenToday}/{status.totalToday}
                    </Text>
                  </View>
                </View>

                <View style={styles.medicationsList}>
                  {patientMeds.length === 0 ? (
                    <Text style={styles.noMedications}>
                      Keine Medikamente hinzugefügt
                    </Text>
                  ) : (
                    patientMeds.map((medication) => (
                      <View key={medication.id} style={styles.medicationItem}>
                        <View style={styles.medicationDetails}>
                          <Text style={styles.medName}>{medication.name}</Text>
                          <Text style={styles.medDosage}>{medication.dosage}</Text>
                          <View style={styles.timesContainer}>
                            {medication.times.map((time, index) => (
                              <View key={index} style={styles.timeChip}>
                                <Clock size={12} color="#6b7280" />
                                <Text style={styles.timeText}>{time}</Text>
                              </View>
                            ))}
                          </View>
                        </View>
                        
                        <View style={styles.medicationActions}>
                          {medication.takenToday ? (
                            <View style={styles.takenIndicator}>
                              <Check size={16} color="#10b981" />
                              <Text style={styles.takenText}>Genommen</Text>
                            </View>
                          ) : (
                            <View style={styles.pendingIndicator}>
                              <Clock size={16} color="#f59e0b" />
                              <Text style={styles.pendingText}>Ausstehend</Text>
                            </View>
                          )}
                          
                          <TouchableOpacity
                            style={styles.deleteButton}
                            onPress={() => {
                              Alert.alert(
                                'Medikament löschen',
                                `${medication.name} wirklich löschen?`,
                                [
                                  { text: 'Abbrechen', style: 'cancel' },
                                  { 
                                    text: 'Löschen', 
                                    style: 'destructive',
                                    onPress: () => removeMedication(medication.id)
                                  }
                                ]
                              );
                            }}
                          >
                            <Trash2 size={16} color="#ef4444" />
                          </TouchableOpacity>
                        </View>
                      </View>
                    ))
                  )}
                </View>

                <TouchableOpacity
                  style={styles.addMedicationButton}
                  onPress={() => {
                    setSelectedPatientId(patient.id);
                    setShowAddMedication(true);
                  }}
                >
                  <Plus size={18} color="#2563eb" />
                  <Text style={styles.addMedicationText}>Medikament hinzufügen</Text>
                </TouchableOpacity>
              </View>
            );
          })
        )}
      </ScrollView>

      {/* Add Patient Modal */}
      <Modal visible={showAddPatientModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Neuer Patient</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Name eingeben"
              value={newPatientName}
              onChangeText={setNewPatientName}
              autoFocus
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={() => {
                  setShowAddPatientModal(false);
                  setNewPatientName('');
                }}
              >
                <Text style={styles.modalCancelText}>Abbrechen</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalSaveButton}
                onPress={handleSavePatient}
              >
                <Text style={styles.modalSaveText}>Speichern</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <AddMedicationModal
        visible={showAddMedication}
        onClose={() => setShowAddMedication(false)}
        patientId={selectedPatientId}
        onAdd={addMedication}
      />
      
      <QRScanner
        visible={showQRScanner}
        onClose={() => setShowQRScanner(false)}
        onScan={handleQRScan}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    padding: 24,
  },
  loginCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    width: '100%',
    maxWidth: 400,
  },
  lockIcon: {
    width: 80,
    height: 80,
    backgroundColor: '#dbeafe',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  loginTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 8,
  },
  loginSubtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 32,
  },
  passwordInput: {
    width: '100%',
    height: 56,
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 18,
    marginBottom: 24,
  },
  loginButton: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    width: '100%',
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  demoHint: {
    marginTop: 16,
    fontSize: 14,
    color: '#9ca3af',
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
    marginBottom: 16,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qrButton: {
    backgroundColor: '#dbeafe',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginRight: 12,
  },
  addButton: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 64,
  },
  emptyTitle: {
    fontSize: 24,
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
  patientCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  patientHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  patientName: {
    fontSize: 22,
    fontWeight: '600',
    color: '#1f2937',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 6,
  },
  statusComplete: {
    color: '#10b981',
  },
  statusIncomplete: {
    color: '#ef4444',
  },
  medicationsList: {
    marginBottom: 16,
  },
  noMedications: {
    fontSize: 16,
    color: '#9ca3af',
    fontStyle: 'italic',
    textAlign: 'center',
    paddingVertical: 16,
  },
  medicationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  medicationDetails: {
    flex: 1,
  },
  medName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  medDosage: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  timesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  timeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginRight: 8,
    marginBottom: 4,
  },
  timeText: {
    fontSize: 12,
    color: '#6b7280',
    marginLeft: 4,
  },
  medicationActions: {
    alignItems: 'flex-end',
  },
  takenIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ecfdf5',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginBottom: 8,
  },
  takenText: {
    fontSize: 12,
    color: '#10b981',
    fontWeight: '600',
    marginLeft: 4,
  },
  pendingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fffbeb',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginBottom: 8,
  },
  pendingText: {
    fontSize: 12,
    color: '#f59e0b',
    fontWeight: '600',
    marginLeft: 4,
  },
  deleteButton: {
    padding: 8,
  },
  addMedicationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    paddingVertical: 12,
    borderWidth: 2,
    borderColor: '#2563eb',
    borderStyle: 'dashed',
  },
  addMedicationText: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  modalInput: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    marginBottom: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalCancelButton: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  modalCancelText: {
    color: '#6b7280',
    fontSize: 16,
    fontWeight: '600',
  },
  modalSaveButton: {
    flex: 1,
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  modalSaveText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});