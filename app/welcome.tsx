import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Link2, ChevronRight } from 'lucide-react-native';

export default function WelcomeScreen() {
  const handleSeniorPatient = () => {
    router.push('/(tabs)');
  };

  const handleCaregiver = () => {
    router.push('/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <View style={styles.logoIcon}>
            <Link2 size={48} color="#00D4AA" />
          </View>
        </View>

        <Text style={styles.title}>Welcome to MedPal</Text>
        <Text style={styles.subtitle}>
          Please select your role to get started
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.primaryButton} 
            onPress={handleSeniorPatient}
          >
            <Text style={styles.primaryButtonText}>Senior / Patient</Text>
            <Text style={styles.primaryButtonSubtext}>
              For taking medications
            </Text>
            <ChevronRight size={24} color="#ffffff" style={styles.buttonIcon} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryButton} 
            onPress={handleCaregiver}
          >
            <Text style={styles.secondaryButtonText}>Caregiver</Text>
            <Text style={styles.secondaryButtonSubtext}>
              For managing medications
            </Text>
            <ChevronRight size={24} color="#ffffff" style={styles.buttonIcon} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.bottomNav}>
        <View style={styles.navItem}>
          <View style={styles.navIcon} />
          <Text style={styles.navText}>Home</Text>
        </View>
        <View style={styles.navItem}>
          <View style={styles.navIcon} />
          <Text style={styles.navText}>Medications</Text>
        </View>
        <View style={styles.navItem}>
          <View style={styles.navIcon} />
          <Text style={styles.navText}>Reminders</Text>
        </View>
        <View style={styles.navItem}>
          <View style={styles.navIcon} />
          <Text style={styles.navText}>Profile</Text>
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
  content: {
    flex: 1,
    paddingHorizontal: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 48,
  },
  logoIcon: {
    width: 120,
    height: 120,
    backgroundColor: '#2a2a2a',
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#00D4AA',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
    marginBottom: 64,
    lineHeight: 24,
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
  primaryButton: {
    backgroundColor: '#00D4AA',
    borderRadius: 16,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  primaryButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
    flex: 1,
  },
  primaryButtonSubtext: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    position: 'absolute',
    left: 24,
    bottom: 8,
  },
  secondaryButton: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#404040',
  },
  secondaryButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
    flex: 1,
  },
  secondaryButtonSubtext: {
    fontSize: 14,
    color: '#9ca3af',
    position: 'absolute',
    left: 24,
    bottom: 8,
  },
  buttonIcon: {
    marginLeft: 16,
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
  navText: {
    fontSize: 12,
    color: '#9ca3af',
  },
});