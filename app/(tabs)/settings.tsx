import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Bell, Volume2, Globe, Shield, Smartphone, CircleHelp as HelpCircle, Info, ChevronRight } from 'lucide-react-native';

export default function SettingsScreen() {
  const handleNotificationSettings = () => {
    Alert.alert('Benachrichtigungen', 'Benachrichtigungseinstellungen werden konfiguriert...');
  };

  const handleVoiceSettings = () => {
    Alert.alert('Spracheinstellungen', 'Sprachassistent-Integration wird konfiguriert...');
  };

  const handleLanguageSettings = () => {
    Alert.alert('Sprache', 'Sprachauswahl wird geladen...');
  };

  const handlePrivacySettings = () => {
    Alert.alert('Datenschutz', 'Datenschutzeinstellungen werden angezeigt...');
  };

  const handleEmergencySettings = () => {
    Alert.alert('Notfall-Kontakte', 'Notfall-Kontakte werden konfiguriert...');
  };

  const handleHelp = () => {
    Alert.alert('Hilfe', 'Hilfe-Sektion wird geladen...');
  };

  const handleAbout = () => {
    Alert.alert(
      'Über die App', 
      'MediReminder v1.0\n\nEine App zur Medikamentenerinnerung mit Angehörigen-Integration.\n\nEntwickelt für bessere Gesundheitsvorsorge.'
    );
  };

  const settingsItems = [
    {
      icon: Bell,
      title: 'Benachrichtigungen',
      subtitle: 'Erinnerungszeiten und Push-Nachrichten',
      onPress: handleNotificationSettings,
    },
    {
      icon: Volume2,
      title: 'Sprachassistent',
      subtitle: 'Sprachsteuerung und Sprachausgabe',
      onPress: handleVoiceSettings,
    },
    {
      icon: Globe,
      title: 'Sprache',
      subtitle: 'Deutsch, English, Türkçe',
      onPress: handleLanguageSettings,
    },
    {
      icon: Shield,
      title: 'Datenschutz',
      subtitle: 'Sicherheit und Datenverarbeitung',
      onPress: handlePrivacySettings,
    },
    {
      icon: Smartphone,
      title: 'Notfall-Kontakte',
      subtitle: 'Angehörige und Betreuer verwalten',
      onPress: handleEmergencySettings,
    },
    {
      icon: HelpCircle,
      title: 'Hilfe',
      subtitle: 'Anleitung und häufige Fragen',
      onPress: handleHelp,
    },
    {
      icon: Info,
      title: 'Über die App',
      subtitle: 'Version und Informationen',
      onPress: handleAbout,
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.header}>
        <Text style={styles.title}>Einstellungen</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.settingsSection}>
          {settingsItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.settingItem,
                index === settingsItems.length - 1 && styles.lastItem,
              ]}
              onPress={item.onPress}
            >
              <View style={styles.settingIcon}>
                <item.icon size={24} color="#2563eb" />
              </View>
              
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>{item.title}</Text>
                <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
              </View>
              
              <ChevronRight size={20} color="#9ca3af" />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>🛡️ Sicherheitshinweis</Text>
            <Text style={styles.infoText}>
              Diese App ersetzt nicht die medizinische Beratung. Bei Fragen zu Ihren 
              Medikamenten wenden Sie sich bitte an Ihren Arzt oder Apotheker.
            </Text>
          </View>
          
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>📞 Notfall</Text>
            <Text style={styles.infoText}>
              Bei medizinischen Notfällen wählen Sie sofort 112 oder wenden Sie sich 
              an die nächste Notaufnahme.
            </Text>
          </View>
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
  settingsSection: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  settingIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#dbeafe',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  infoSection: {
    marginBottom: 32,
  },
  infoCard: {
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
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
});