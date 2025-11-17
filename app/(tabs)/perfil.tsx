import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Image, Modal } from 'react-native';
import { LogOut, Bell, CreditCard, ExternalLink, X, IdCard } from 'lucide-react-native';
import { router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { LoginModal } from '@/components/LoginModal';
import { WebView } from 'react-native-webview';

export default function PerfilScreen() {
  const { user, isAuthenticated, logout } = useAuth();
  const [loginModalVisible, setLoginModalVisible] = useState(false);
  const [membershipModalVisible, setMembershipModalVisible] = useState(false);
  const [credentialVisible, setCredentialVisible] = useState(false);

  const handleLogin = () => {
    setLoginModalVisible(true);
  };

  const handleMembership = () => {
    setMembershipModalVisible(true);
  };

  const handlePayment = () => {
    console.log('Pagar cuota social');
    // Handle payment
  };

  const handleCredential = () => {
    setCredentialVisible(true);
  };

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Perfil</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.loginSection}>
            <Text style={styles.loginTitle}>Accede a tu cuenta</Text>
            <Text style={styles.loginSubtitle}>
              Inicia sesión para acceder a todas las funcionalidades del club
            </Text>

            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
              <Text style={styles.loginButtonText}>Iniciar sesión</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.membershipButton} onPress={handleMembership}>
              <ExternalLink size={20} color="#1B365D" />
              <Text style={styles.membershipButtonText}>Hazte socio</Text>
            </TouchableOpacity>
          </View>
        </View>

        <LoginModal 
          visible={loginModalVisible} 
          onClose={() => setLoginModalVisible(false)} 
        />

        <Modal visible={membershipModalVisible} animationType="slide">
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Hazte Socio</Text>
              <TouchableOpacity 
                onPress={() => setMembershipModalVisible(false)}
                style={styles.closeButton}
              >
                <X size={24} color="#666" />
              </TouchableOpacity>
            </View>
            <WebView 
              source={{ uri: 'https://stadioitaliano.cl/cotizador' }}
              style={styles.webview}
            />
          </SafeAreaView>
        </Modal>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>Perfil</Text>
          <TouchableOpacity style={styles.notificationButton}>
            <Bell size={24} color="#1B365D" />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* User Info Section */}
          <View style={styles.userSection}>
            <TouchableOpacity onPress={handleCredential}>
              <Image source={{ uri: user?.avatar }} style={styles.avatar} />
            </TouchableOpacity>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{user?.name}</Text>
              <Text style={styles.userEmail}>{user?.email}</Text>
            </View>
          </View>

          {/* Membership Info */}
          <View style={styles.membershipCard}>
            <View style={styles.membershipHeader}>
              <Text style={styles.membershipTitle}>Información de Membresía</Text>
            </View>
            
            <View style={styles.membershipDetails}>
              <View style={styles.membershipRow}>
                <Text style={styles.membershipLabel}>Tipo de plan:</Text>
                <Text style={styles.membershipValue}>{user?.planType}</Text>
              </View>
              
              <View style={styles.membershipRow}>
                <Text style={styles.membershipLabel}>Fecha de vencimiento:</Text>
                <Text style={styles.membershipValue}>{user?.expirationDate}</Text>
              </View>
              
              <View style={styles.membershipRow}>
                <Text style={styles.membershipLabel}>Días restantes:</Text>
                <Text style={[styles.membershipValue, styles.daysRemaining]}>
                  {user?.membershipDays} días
                </Text>
              </View>
            </View>

            <TouchableOpacity style={styles.paymentButton} onPress={handlePayment}>
              <CreditCard size={20} color="#FFFFFF" />
              <Text style={styles.paymentButtonText}>Pagar cuota social</Text>
            </TouchableOpacity>
          </View>

          {/* Convenios y Beneficios Button */}
          <TouchableOpacity style={styles.conveniosButton} onPress={() => router.push('/(tabs)/convenios')}>
            <ExternalLink size={20} color="#1B365D" />
            <Text style={styles.conveniosText}>Convenios y Beneficios</Text>
          </TouchableOpacity>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutButton} onPress={logout}>
            <LogOut size={20} color="#E74C3C" />
            <Text style={styles.logoutText}>Cerrar sesión</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Digital Credential Modal */}
      <Modal visible={credentialVisible} animationType="fade" transparent>
        <View style={styles.credentialOverlay}>
          <View style={styles.credentialModal}>
            <TouchableOpacity 
              style={styles.credentialClose}
              onPress={() => setCredentialVisible(false)}
            >
              <X size={24} color="#FFFFFF" />
            </TouchableOpacity>

            <View style={styles.credentialCard}>
              <View style={styles.credentialHeader}>
                <IdCard size={32} color="#1B365D" />
                <Text style={styles.credentialTitle}>Credencial Digital</Text>
              </View>

              <Image source={{ uri: user?.avatar }} style={styles.credentialAvatar} />
              
              <Text style={styles.credentialName}>{user?.name}</Text>
              <Text style={styles.credentialEmail}>{user?.email}</Text>
              <Text style={styles.credentialPlan}>{user?.planType}</Text>
              
              <View style={styles.credentialFooter}>
                <Text style={styles.credentialClub}>STADIO ITALIANO</Text>
                <Text style={styles.credentialYear}>2025</Text>
              </View>
            </View>
          </View>
        </View>
      </Modal>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B365D',
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    backgroundColor: '#E74C3C',
    borderRadius: 4,
  },
  content: {
    padding: 20,
  },
  loginSection: {
    alignItems: 'center',
    paddingTop: 60,
  },
  loginTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1B365D',
    marginBottom: 12,
    textAlign: 'center',
  },
  loginSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  loginButton: {
    backgroundColor: '#1B365D',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginBottom: 16,
    minWidth: 200,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  membershipButton: {
    backgroundColor: '#E8F2FF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#1B365D',
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 200,
    justifyContent: 'center',
    gap: 8,
  },
  membershipButtonText: {
    color: '#1B365D',
    fontSize: 16,
    fontWeight: '600',
  },
  userSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B365D',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
  },
  membershipCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  membershipHeader: {
    marginBottom: 16,
  },
  membershipTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B365D',
  },
  membershipDetails: {
    marginBottom: 20,
  },
  membershipRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  membershipLabel: {
    fontSize: 14,
    color: '#666',
  },
  membershipValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  daysRemaining: {
    color: '#27AE60',
  },
  paymentButton: {
    backgroundColor: '#1B365D',
    paddingVertical: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  paymentButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  conveniosButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#1B365D',
    gap: 8,
    marginBottom: 16,
  },
  conveniosText: {
    color: '#1B365D',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E74C3C',
    gap: 8,
  },
  logoutText: {
    color: '#E74C3C',
    fontSize: 16,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B365D',
  },
  closeButton: {
    padding: 4,
  },
  webview: {
    flex: 1,
  },
  credentialOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  credentialModal: {
    width: '100%',
    maxWidth: 320,
  },
  credentialClose: {
    alignSelf: 'flex-end',
    marginBottom: 20,
    padding: 8,
  },
  credentialCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  credentialHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  credentialTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1B365D',
    marginTop: 8,
  },
  credentialAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 16,
  },
  credentialName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B365D',
    marginBottom: 4,
    textAlign: 'center',
  },
  credentialEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    textAlign: 'center',
  },
  credentialPlan: {
    fontSize: 16,
    fontWeight: '600',
    color: '#27AE60',
    marginBottom: 20,
    textAlign: 'center',
  },
  credentialFooter: {
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    paddingTop: 20,
    width: '100%',
  },
  credentialClub: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1B365D',
    letterSpacing: 2,
  },
  credentialYear: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});