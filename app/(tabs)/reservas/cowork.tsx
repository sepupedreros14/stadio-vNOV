import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { ArrowLeft, Calendar, Clock, Users, Briefcase } from 'lucide-react-native';
import { router } from 'expo-router';

export default function CoworkScreen() {
  const [selectedRoom, setSelectedRoom] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const rooms = ['Sala Milano', 'Sala Roma', 'Sala Venezia', 'Sala Firenze'];
  const dates = ['Hoy', 'Mañana', '25 Ene', '26 Ene', '27 Ene'];
  const times = ['09:00', '11:00', '14:00', '16:00', '18:00'];

  const handleReservation = () => {
    if (!selectedRoom || !selectedDate || !selectedTime) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }
    
    Alert.alert(
      'Reserva confirmada',
      `${selectedRoom} reservada para el ${selectedDate} a las ${selectedTime}`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1B365D" />
        </TouchableOpacity>
        <Text style={styles.title}>Salas CoWork</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.coworkInfo}>
          <Briefcase size={32} color="#3498DB" />
          <Text style={styles.coworkName}>Salas de Reuniones</Text>
          <Text style={styles.coworkDescription}>
            Espacios profesionales equipados con tecnología de vanguardia
          </Text>
        </View>

        {/* Room Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Seleccionar sala</Text>
          <View style={styles.optionsContainer}>
            {rooms.map((room) => (
              <TouchableOpacity
                key={room}
                style={[
                  styles.optionButton,
                  selectedRoom === room && styles.optionButtonSelected
                ]}
                onPress={() => setSelectedRoom(room)}
              >
                <Users size={16} color={selectedRoom === room ? '#FFFFFF' : '#1B365D'} />
                <Text style={[
                  styles.optionText,
                  selectedRoom === room && styles.optionTextSelected
                ]}>
                  {room}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Date Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Seleccionar fecha</Text>
          <View style={styles.optionsContainer}>
            {dates.map((date) => (
              <TouchableOpacity
                key={date}
                style={[
                  styles.optionButton,
                  selectedDate === date && styles.optionButtonSelected
                ]}
                onPress={() => setSelectedDate(date)}
              >
                <Calendar size={16} color={selectedDate === date ? '#FFFFFF' : '#1B365D'} />
                <Text style={[
                  styles.optionText,
                  selectedDate === date && styles.optionTextSelected
                ]}>
                  {date}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Time Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Seleccionar hora</Text>
          <View style={styles.optionsContainer}>
            {times.map((time) => (
              <TouchableOpacity
                key={time}
                style={[
                  styles.optionButton,
                  selectedTime === time && styles.optionButtonSelected
                ]}
                onPress={() => setSelectedTime(time)}
              >
                <Clock size={16} color={selectedTime === time ? '#FFFFFF' : '#1B365D'} />
                <Text style={[
                  styles.optionText,
                  selectedTime === time && styles.optionTextSelected
                ]}>
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.reserveButton} onPress={handleReservation}>
          <Text style={styles.reserveButtonText}>Confirmar Reserva</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  backButton: {
    padding: 8,
    backgroundColor: '#F0F4F8',
    borderRadius: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B365D',
  },
  placeholder: {
    width: 40,
  },
  content: {
    padding: 20,
  },
  coworkInfo: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  coworkName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1B365D',
    marginTop: 12,
    marginBottom: 8,
  },
  coworkDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B365D',
    marginBottom: 12,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#1B365D',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  optionButtonSelected: {
    backgroundColor: '#1B365D',
  },
  optionText: {
    fontSize: 14,
    color: '#1B365D',
    fontWeight: '600',
  },
  optionTextSelected: {
    color: '#FFFFFF',
  },
  reserveButton: {
    backgroundColor: '#3498DB',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  reserveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});