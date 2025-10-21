// Utility functions for generating QR code data for medications

export interface MedicationQRData {
  type: 'medication';
  name: string;
  dosage: string;
  times: string[];
  instructions?: string;
}

export function generateMedicationQRData(
  name: string,
  dosage: string,
  times: string[],
  instructions?: string
): string {
  const data: MedicationQRData = {
    type: 'medication',
    name,
    dosage,
    times,
    instructions,
  };
  
  return JSON.stringify(data);
}

export function parseMedicationQRData(qrData: string): MedicationQRData | null {
  try {
    const parsed = JSON.parse(qrData);
    if (parsed.type === 'medication') {
      return parsed as MedicationQRData;
    }
    return null;
  } catch (error) {
    return null;
  }
}

// Example QR codes for testing:
export const SAMPLE_QR_CODES = {
  aspirin: generateMedicationQRData(
    'Aspirin 100mg',
    '1 Tablette',
    ['08:00', '20:00'],
    'Mit Wasser einnehmen'
  ),
  vitaminD: generateMedicationQRData(
    'Vitamin D3',
    '2 Tropfen',
    ['12:00'],
    'Zu einer Mahlzeit einnehmen'
  ),
  bloodPressure: generateMedicationQRData(
    'Blutdrucktablette',
    '1 Tablette',
    ['08:00'],
    'Morgens vor dem Frühstück'
  ),
};