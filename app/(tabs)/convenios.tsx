import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image } from 'react-native';
import { ArrowLeft, ExternalLink, MapPin, Phone, Clock } from 'lucide-react-native';
import { router } from 'expo-router';

interface Convenio {
  id: string;
  name: string;
  category: string;
  description: string;
  discount: string;
  image: string;
  address: string;
  phone: string;
  hours: string;
}

export default function ConveniosScreen() {
  const convenios: Convenio[] = [
    {
      id: '1',
      name: 'Restaurante Il Giardino',
      category: 'Gastronomía',
      description: 'Auténtica cocina italiana con descuentos especiales para socios',
      discount: '20% descuento',
      image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg',
      address: 'Av. Providencia 1234, Providencia',
      phone: '+56 2 2234 5678',
      hours: 'Lun-Dom: 12:00 - 23:00',
    },
    {
      id: '2',
      name: 'Clínica Dental Sonrisa',
      category: 'Salud',
      description: 'Atención dental integral con tecnología de vanguardia',
      discount: '15% descuento',
      image: 'https://images.pexels.com/photos/305568/pexels-photo-305568.jpeg',
      address: 'Las Condes 5678, Las Condes',
      phone: '+56 2 2345 6789',
      hours: 'Lun-Vie: 9:00 - 19:00',
    },
    {
      id: '3',
      name: 'Farmacia Cruz Verde',
      category: 'Salud',
      description: 'Medicamentos y productos de salud con precios preferenciales',
      discount: '10% descuento',
      image: 'https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg',
      address: 'Múltiples sucursales',
      phone: '+56 2 2456 7890',
      hours: '24 horas',
    },
    {
      id: '4',
      name: 'Librería Italiana',
      category: 'Cultura',
      description: 'Libros en italiano e inglés, material educativo y souvenirs',
      discount: '25% descuento',
      image: 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg',
      address: 'Av. Italia 890, Ñuñoa',
      phone: '+56 2 2567 8901',
      hours: 'Lun-Sáb: 10:00 - 20:00',
    },
    {
      id: '5',
      name: 'Spa Wellness',
      category: 'Bienestar',
      description: 'Tratamientos de relajación y belleza para socios',
      discount: '30% descuento',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg',
      address: 'Vitacura 2345, Vitacura',
      phone: '+56 2 2678 9012',
      hours: 'Lun-Dom: 9:00 - 21:00',
    },
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      'Gastronomía': '#E74C3C',
      'Salud': '#27AE60',
      'Cultura': '#9B59B6',
      'Bienestar': '#3498DB',
    };
    return colors[category as keyof typeof colors] || '#95A5A6';
  };

  const handleContact = (phone: string) => {
    console.log('Llamar a:', phone);
    // Implement phone call functionality
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1B365D" />
        </TouchableOpacity>
        <Text style={styles.title}>Convenios y Beneficios</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.subtitle}>
          Disfruta de descuentos exclusivos en nuestros establecimientos aliados
        </Text>

        {convenios.map((convenio) => (
          <View key={convenio.id} style={styles.convenioCard}>
            <Image source={{ uri: convenio.image }} style={styles.convenioImage} />
            
            <View style={styles.convenioContent}>
              <View style={styles.convenioHeader}>
                <Text style={styles.convenioName}>{convenio.name}</Text>
                <View style={[
                  styles.categoryTag, 
                  { backgroundColor: `${getCategoryColor(convenio.category)}15` }
                ]}>
                  <Text style={[
                    styles.categoryText, 
                    { color: getCategoryColor(convenio.category) }
                  ]}>
                    {convenio.category}
                  </Text>
                </View>
              </View>

              <Text style={styles.convenioDescription}>{convenio.description}</Text>

              <View style={styles.discountContainer}>
                <Text style={styles.discountText}>{convenio.discount}</Text>
              </View>

              <View style={styles.convenioDetails}>
                <View style={styles.detailRow}>
                  <MapPin size={14} color="#666" />
                  <Text style={styles.detailText}>{convenio.address}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Clock size={14} color="#666" />
                  <Text style={styles.detailText}>{convenio.hours}</Text>
                </View>
              </View>

              <TouchableOpacity 
                style={styles.contactButton}
                onPress={() => handleContact(convenio.phone)}
              >
                <Phone size={16} color="#FFFFFF" />
                <Text style={styles.contactButtonText}>Contactar</Text>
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
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  convenioCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  convenioImage: {
    width: '100%',
    height: 160,
    backgroundColor: '#F0F0F0',
  },
  convenioContent: {
    padding: 16,
  },
  convenioHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  convenioName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B365D',
    flex: 1,
    marginRight: 12,
  },
  categoryTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  convenioDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  discountContainer: {
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  discountText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#27AE60',
  },
  convenioDetails: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    fontSize: 13,
    color: '#666',
    marginLeft: 8,
    flex: 1,
  },
  contactButton: {
    backgroundColor: '#1B365D',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  contactButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
  },
  backButtonText: {
    color: '#1B365D',
    fontSize: 16,
    fontWeight: '600',
  },
});