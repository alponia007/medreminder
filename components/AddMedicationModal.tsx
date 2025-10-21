import { Medication } from '@/store/medicationStore';
import { Clock, Minus, Plus, QrCode, X } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { QRScanner } from './QRScanner';

interface AddMedicationModalProps {
  visible: boolean;
  onClose: () => void;
  patientId: string;
  onAdd: (medication: Omit<Medication, 'id' | 'createdAt' | 'takenToday'>) => void;
}

export function AddMedicationModal({ visible, onClose, patientId, onAdd }: AddMedicationModalProps) {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [times, setTimes] = useState(['08:00']);
  const [showQRScanner, setShowQRScanner] = useState(false);

  const resetForm = () => {
    setName('');
    setDosage('');
    setTimes(['08:00']);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = () => {
    if (!name.trim() || !dosage.trim() || times.length === 0) {
      return;
    }

    const newMedication = {
      patientId,
      name: name.trim(),
      dosage: dosage.trim(),
      times: times.filter(time => time.trim() !== ''),
      startDate: new Date(),
    };

    onAdd(newMedication as Medication);
    handleClose();
  };

  const addTime = () => {
    setTimes([...times, '12:00']);
  };

  const removeTime = (index: number) => {
    if (times.length > 1) {
      setTimes(times.filter((_, i) => i !== index));
    }
  };

  const updateTime = (index: number, time: string) => {
    const newTimes = [...times];
    newTimes[index] = time;
    setTimes(newTimes);
  };

  const handleQRScan = (data: string) => {
    try {
      const medicationData = JSON.parse(data);
      if (medicationData.type === 'medication') {
        setName(medicationData.name || '');
        setDosage(medicationData.dosage || '');
        setTimes(medicationData.times || ['08:00']);
      }
    } catch (error) {
      // If not valid JSON, use the raw data as medication name
      setName(data);
    }
  };
  return (
    <>
      <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Medikament hinzufügen</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity 
              onPress={() => setShowQRScanner(true)} 
              style={styles.qrScanButton}
            >
              <QrCode size={20} color="#2563eb" />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
              <X size={24} color="#6b7280" />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Medikamentenname *</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="z.B. Blutdrucktablette"
              autoCapitalize="words"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Dosierung *</Text>
            <TextInput
              style={styles.input}
              value={dosage}
              onChangeText={setDosage}
              placeholder="z.B. 1 Tablette, 2 Tropfen"
              autoCapitalize="sentences"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Einnahmezeiten *</Text>
            {times.map((time, index) => (
              <View key={index} style={styles.timeRow}>
                <View style={styles.timeInputContainer}>
                  <Clock size={20} color="#6b7280" />
                  <TextInput
                    style={styles.timeInput}
                    value={time}
                    onChangeText={(text) => updateTime(index, text)}
                    placeholder="08:00"
                    keyboardType="numbers-and-punctuation"
                  />
                </View>
                {times.length > 1 && (
                  <TouchableOpacity
                    onPress={() => removeTime(index)}
                    style={styles.removeTimeButton}
                  >
                    <Minus size={20} color="#ef4444" />
                  </TouchableOpacity>
                )}
              </View>
            ))}
            
            <TouchableOpacity onPress={addTime} style={styles.addTimeButton}>
              <Plus size={20} color="#2563eb" />
              <Text style={styles.addTimeText}>Weitere Uhrzeit hinzufügen</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity onPress={handleClose} style={styles.cancelButton}>
            <Text style={styles.cancelButtonText}>Abbrechen</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={handleSubmit} style={styles.saveButton}>
            <Text style={styles.saveButtonText}>Speichern</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
      
      <QRScanner
        visible={showQRScanner}
        onClose={() => setShowQRScanner(false)}
        onScan={handleQRScan}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f2937',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qrScanButton: {
    padding: 8,
    marginRight: 8,
    backgroundColor: '#dbeafe',
    borderRadius: 8,
  },
  closeButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  formGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: '#1f2937',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  timeInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  timeInput: {
    flex: 1,
    fontSize: 16,
    color: '#1f2937',
    marginLeft: 12,
  },
  removeTimeButton: {
    marginLeft: 12,
    padding: 12,
    backgroundColor: '#fef2f2',
    borderRadius: 8,
  },
  addTimeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    borderWidth: 2,
    borderColor: '#2563eb',
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 16,
    marginTop: 8,
  },
  addTimeText: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  footer: {
    flexDirection: 'row',
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginRight: 12,
  },
  cancelButtonText: {
    color: '#6b7280',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginLeft: 12,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});