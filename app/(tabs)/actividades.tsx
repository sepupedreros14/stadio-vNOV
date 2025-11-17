import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Calendar, Clock, MapPin, Ticket, UserPlus, CalendarPlus } from 'lucide-react-native';

interface Activity {
  id: string;
  title: string;
  type: string;
  date: string;
  time: string;
  location: string;
}

export default function ActividadesScreen() {
  const activities: Activity[] = [
    {
      id: '1',
      title: 'Torneo de Tenis Dobles',
      type: 'Deportivo',
      date: '25 Ene',
      time: '16:00',
      location: 'Canchas de tenis',
    },
    {
      id: '2',
      title: 'Cena Cultural Italiana',
      type: 'Cultural',
      date: '28 Ene',
      time: '20:00',
      location: 'Restaurante Radici',
    },
    {
      id: '3',
      title: 'Clase de Aquaeróbicos',
      type: 'Fitness',
      date: '30 Ene',
      time: '09:00',
      location: 'Piscina principal',
    },
    {
      id: '4',
      title: 'Conferencia de Negocios',
      type: 'Empresarial',
      date: '2 Feb',
      time: '14:00',
      location: 'Sala Cowork',
    },
    {
      id: '5',
      title: 'Festival de Música Italiana',
      type: 'Cultural',
      date: '5 Feb',
      time: '19:30',
      location: 'Salón principal',
    },
  ];

  const handleTickets = (activityId: string) => {
    console.log('Buy tickets for:', activityId);
  };

  const handleRegister = (activityId: string) => {
    console.log('Register for:', activityId);
  };

  const handleCalendar = (activityId: string) => {
    console.log('Save to calendar:', activityId);
  };

  const getTypeColor = (type: string) => {
    const colors = {
      'Deportivo': '#E74C3C',
      'Cultural': '#9B59B6',
      'Fitness': '#27AE60',
      'Empresarial': '#3498DB',
    };
    return colors[type as keyof typeof colors] || '#95A5A6';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Actividades</Text>
        <Text style={styles.subtitle}>Próximos eventos y actividades</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activities.map((activity) => (
          <View key={activity.id} style={styles.activityCard}>
            <View style={styles.activityHeader}>
              <View style={styles.activityInfo}>
                <Text style={styles.activityTitle}>{activity.title}</Text>
                <View style={[styles.typeTag, { backgroundColor: `${getTypeColor(activity.type)}15` }]}>
                  <Text style={[styles.typeText, { color: getTypeColor(activity.type) }]}>
                    {activity.type}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.activityDetails}>
              <View style={styles.detailRow}>
                <Calendar size={16} color="#666" />
                <Text style={styles.detailText}>{activity.date}</Text>
              </View>
              <View style={styles.detailRow}>
                <Clock size={16} color="#666" />
                <Text style={styles.detailText}>{activity.time}</Text>
              </View>
              <View style={styles.detailRow}>
                <MapPin size={16} color="#666" />
                <Text style={styles.detailText}>{activity.location}</Text>
              </View>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.primaryButton]}
                onPress={() => handleTickets(activity.id)}
              >
                <Ticket size={16} color="#FFFFFF" />
                <Text style={styles.primaryButtonText}>Entradas</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.actionButton, styles.secondaryButton]}
                onPress={() => handleRegister(activity.id)}
              >
                <UserPlus size={16} color="#1B365D" />
                <Text style={styles.secondaryButtonText}>Inscribirse</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.calendarButton}
                onPress={() => handleCalendar(activity.id)}
              >
                <CalendarPlus size={20} color="#666" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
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
  activityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  activityHeader: {
    marginBottom: 16,
  },
  activityInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B365D',
    flex: 1,
    marginRight: 12,
  },
  typeTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  typeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  activityDetails: {
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    flex: 1,
    justifyContent: 'center',
    gap: 6,
  },
  primaryButton: {
    backgroundColor: '#1B365D',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#E8F2FF',
    borderWidth: 1,
    borderColor: '#1B365D',
  },
  secondaryButtonText: {
    color: '#1B365D',
    fontSize: 14,
    fontWeight: '600',
  },
  calendarButton: {
    padding: 10,
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
  },
});