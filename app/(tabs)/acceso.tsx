import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { ChevronDown, Users } from 'lucide-react-native';
import { QRCodeDisplay } from '@/components/QRCodeDisplay';

export default function AccesoScreen() {
  const [selectedAccess, setSelectedAccess] = useState('Peatonal Apoquindo');
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const accessOptions = [
    'Peatonal Apoquindo',
    'Vehicular Apoquindo',
    'Vehicular Dell\'Orto',
    'Peatonal Dell\'Orto',
  ];

  const handleInvitations = () => {
    console.log('Invitaciones pressed');
    // Navigate to invitations screen
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Acceso</Text>
          <Text style={styles.subtitle}>Código QR para ingresar al club</Text>
        </View>

        <View style={styles.content}>
          {/* QR Code Section */}
          <View style={styles.qrSection}>
            <QRCodeDisplay />
            <Text style={styles.qrDescription}>
              Muestra este código en la entrada seleccionada
            </Text>
          </View>

          {/* Access Selection */}
          <View style={styles.dropdownSection}>
            <Text style={styles.dropdownLabel}>Seleccionar entrada:</Text>
            <TouchableOpacity 
              style={styles.dropdown}
              onPress={() => setDropdownVisible(!dropdownVisible)}
            >
              <Text style={styles.dropdownText}>{selectedAccess}</Text>
              <ChevronDown 
                size={20} 
                color="#666" 
                style={[
                  styles.dropdownIcon,
                  dropdownVisible && styles.dropdownIconRotated
                ]} 
              />
            </TouchableOpacity>

            {dropdownVisible && (
              <View style={styles.dropdownMenu}>
                {accessOptions.map((option, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.dropdownOption,
                      option === selectedAccess && styles.dropdownOptionSelected
                    ]}
                    onPress={() => {
                      setSelectedAccess(option);
                      setDropdownVisible(false);
                    }}
                  >
                    <Text style={[
                      styles.dropdownOptionText,
                      option === selectedAccess && styles.dropdownOptionTextSelected
                    ]}>
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Invitations Button */}
          <TouchableOpacity style={styles.invitationsButton} onPress={handleInvitations}>
            <Users size={24} color="#1B365D" />
            <Text style={styles.invitationsText}>Invitaciones</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B365D',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  content: {
    padding: 20,
  },
  qrSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  qrDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 20,
  },
  dropdownSection: {
    marginBottom: 30,
  },
  dropdownLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1B365D',
    marginBottom: 8,
  },
  dropdown: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
  dropdownIcon: {
    transform: [{ rotate: '0deg' }],
  },
  dropdownIconRotated: {
    transform: [{ rotate: '180deg' }],
  },
  dropdownMenu: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  dropdownOption: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  dropdownOptionSelected: {
    backgroundColor: '#E8F2FF',
  },
  dropdownOptionText: {
    fontSize: 16,
    color: '#333',
  },
  dropdownOptionTextSelected: {
    color: '#1B365D',
    fontWeight: '600',
  },
  invitationsButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 2,
    borderColor: '#1B365D',
  },
  invitationsText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1B365D',
    marginLeft: 12,
  },
});