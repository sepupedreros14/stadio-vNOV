import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Coffee, Users, Trophy } from 'lucide-react-native';
import { router } from 'expo-router';

export default function ReservasScreen() {
  const handleReserva = (type: string) => {
    console.log('Reserva:', type);
    router.push(`/(tabs)/reservas/${type}`);
  };

  const reservationTypes = [
    {
      id: 'radici', 
      name: 'Radici',
      description: 'Restaurante y bar',
      icon: Coffee,
      color: '#E74C3C',
    },
    {
      id: 'cowork',
      name: 'CoWork',
      description: 'Sala de reuniones',
      icon: Users,
      color: '#3498DB',
    },
    {
      id: 'tenis',
      name: 'Canchas de tenis',
      description: 'Reserva tu cancha',
      icon: Trophy,
      color: '#27AE60',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Reservas</Text>
        <Text style={styles.subtitle}>Selecciona el servicio que deseas reservar</Text>
      </View>

      <View style={styles.content}>
        {reservationTypes.map((type) => {
          const IconComponent = type.icon;
          return (
            <TouchableOpacity
              key={type.id}
              style={[styles.reservationCard, { borderLeftColor: type.color }]}
              onPress={() => handleReserva(type.id)}
            >
              <View style={[styles.iconContainer, { backgroundColor: `${type.color}15` }]}>
                <IconComponent size={32} color={type.color} />
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{type.name}</Text>
                <Text style={styles.cardDescription}>{type.description}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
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
  reservationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderLeftWidth: 4,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B365D',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
  },
});