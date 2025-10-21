import { create } from 'zustand';

export interface Patient {
  id: string;
  name: string;
  createdAt: Date;
}

export interface Medication {
  id: string;
  patientId: string;
  name: string;
  dosage: string;
  times: string[]; // Array of times like ['08:00', '12:00', '20:00']
  duration?: number; // Duration in days, undefined means indefinite
  startDate: Date;
  taken: boolean;
  takenToday: boolean;
  lastTaken?: Date;
  createdAt: Date;
}

interface MedicationStore {
  patients: Patient[];
  medications: Medication[];
  addPatient: (name: string) => void;
  addMedication: (medication: Omit<Medication, 'id' | 'createdAt' | 'taken' | 'takenToday'>) => void;
  removeMedication: (id: string) => void;
  markAsTaken: (medicationId: string) => void;
  snoozeReminder: (medicationId: string) => void;
  getTodaysMedications: () => Medication[];
  resetDailyStatus: () => void;
}

export const useMedicationStore = create<MedicationStore>()(
  (set, get) => ({
      patients: [
        {
          id: '1',
          name: 'Maria Müller',
          createdAt: new Date(),
        },
      ],
      medications: [
        {
          id: '1',
          patientId: '1',
          name: 'Blutdrucktablette',
          dosage: '1 Tablette',
          times: ['08:00', '20:00'],
          startDate: new Date(),
          taken: false,
          takenToday: false,
          createdAt: new Date(),
        },
        {
          id: '2',
          patientId: '1',
          name: 'Vitamin D3',
          dosage: '2 Tropfen',
          times: ['12:00'],
          startDate: new Date(),
          taken: false,
          takenToday: false,
          createdAt: new Date(),
        },
      ],

      addPatient: (name: string) => {
        const newPatient: Patient = {
          id: Date.now().toString(),
          name,
          createdAt: new Date(),
        };
        
        set((state) => ({
          patients: [...state.patients, newPatient],
        }));
      },

      addMedication: (medicationData) => {
        const newMedication: Medication = {
          ...medicationData,
          id: Date.now().toString(),
          createdAt: new Date(),
          taken: false,
          takenToday: false,
        };
        
        set((state) => ({
          medications: [...state.medications, newMedication],
        }));
      },

      removeMedication: (id: string) => {
        set((state) => ({
          medications: state.medications.filter(med => med.id !== id),
        }));
      },

      markAsTaken: (medicationId: string) => {
        set((state) => ({
          medications: state.medications.map(med =>
            med.id === medicationId
              ? { ...med, taken: true, takenToday: true, lastTaken: new Date() }
              : med
          ),
        }));
      },

      snoozeReminder: (medicationId: string) => {
        // In a real app, this would set a timer for 15 minutes
        console.log(`Snoozed medication ${medicationId} for 15 minutes`);
      },

      getTodaysMedications: () => {
        // For senior mode, show medications for the first patient (Maria Müller)
        // In a real app, this would be based on the logged-in user
        const firstPatient = get().patients[0];
        if (!firstPatient) return [];
        return get().medications.filter(med => med.patientId === firstPatient.id);
      },

      resetDailyStatus: () => {
        set((state) => ({
          medications: state.medications.map(med => ({
            ...med,
            taken: false,
            takenToday: false,
          })),
        }));
      },
    })
);