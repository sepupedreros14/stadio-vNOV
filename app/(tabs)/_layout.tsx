import { Tabs } from 'expo-router';
import { Chrome as Home, User, Calendar, Key, MapPin } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { Platform } from 'react-native';

export default function TabLayout() {
  const { isAuthenticated } = useAuth();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E5E5E5',
          borderTopWidth: 1,
          paddingTop: 6,
          paddingBottom: Platform.OS === 'ios' ? 20 : 6,
          height: Platform.OS === 'ios' ? 85 : 65,
        },
        tabBarActiveTintColor: '#1B365D',
        tabBarInactiveTintColor: '#999',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 2,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ size, color }) => (
            <Home size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="reservas"
        options={{
          title: 'Reservas',
          tabBarIcon: ({ size, color }) => (
            <Calendar size={22} color={color} />
          ),
          href: isAuthenticated ? '/reservas' : null,
        }}
      />
      <Tabs.Screen
        name="acceso"
        options={{
          title: 'Acceso',
          tabBarIcon: ({ size, color }) => (
            <Key size={22} color={color} />
          ),
          href: isAuthenticated ? '/acceso' : null,
        }}
      />
      <Tabs.Screen
        name="actividades"
        options={{
          title: 'Actividades',
          tabBarIcon: ({ size, color }) => (
            <MapPin size={22} color={color} />
          ),
          href: isAuthenticated ? '/actividades' : null,
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ size, color }) => (
            <User size={22} color={color} />
          ),
        }}
      />
      {/* Hide nested routes from tab bar */}
      <Tabs.Screen
        name="convenios"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="noticia/[id]"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="reservas/radici"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="reservas/cowork"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="reservas/tenis"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}