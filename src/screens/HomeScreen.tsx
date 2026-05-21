import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

// --- 1. COMPONENTES AUXILIARES (Definidos antes del componente principal) ---

const ActionItem = ({ icon, label }: { icon: any; label: string }) => (
  <TouchableOpacity style={styles.actionItem}>
    <Ionicons name={icon} size={24} color="#FFFFFF" />
    <Text style={styles.actionLabel}>{label}</Text>
  </TouchableOpacity>
);

const SectionHeader = ({ title, linkText }: { title: string; linkText: string }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <TouchableOpacity><Text style={styles.sectionLink}>{linkText}</Text></TouchableOpacity>
  </View>
);

const QuickActionIcon = ({ icon, label, color }: { icon: any; label: string; color: string }) => (
  <View style={styles.quickActionItem}>
    <View style={[styles.quickActionCircle, { backgroundColor: color + '15' }]}>
      <MaterialCommunityIcons name={icon} size={26} color={color} />
    </View>
    <Text style={styles.quickActionLabel}>{label}</Text>
  </View>
);

const AccountItem = ({ title, number, amount, icon, iconCol }: any) => (
  <TouchableOpacity style={styles.accountItem}>
    <View style={styles.accountLead}>
      <View style={[styles.accIcon, { backgroundColor: iconCol + '15' }]}>
        <MaterialCommunityIcons name={icon} size={22} color={iconCol} />
      </View>
      <View>
        <Text style={styles.accTitle}>{title}</Text>
        <Text style={styles.accNumber}>•••• {number}</Text>
      </View>
    </View>
    <Text style={styles.accAmount}>{amount}</Text>
  </TouchableOpacity>
);

const TabItem = ({ icon, label, active = false }: any) => (
  <TouchableOpacity style={styles.tabItem}>
    <Ionicons name={icon as any} size={24} color={active ? '#2563EB' : '#94A3B8'} />
    <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{label}</Text>
  </TouchableOpacity>
);

// --- 2. COMPONENTE PRINCIPAL (HomeScreen) ---

const HomeScreen = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* HEADER: Saludo y Perfil */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.profileBadge}>
            <Text style={styles.profileText}>MV</Text>
          </View>
          <View style={styles.welcomeTextContainer}>
            <Text style={styles.welcomeTitle}>¡Hola, María!</Text>
            <Text style={styles.welcomeSubtitle}>Bienvenida de nuevo</Text>
          </View>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={26} color="#0F172A" />
            <View style={styles.dotNotification} />
          </TouchableOpacity>
        </View>
      </View>

      {/* 3. BOTONES DE NAVEGACIÓN (Visibles) */}
      <View style={styles.authNavigationContainer}>
        <TouchableOpacity 
          style={[styles.authButton, styles.loginBtn]} 
          onPress={() => router.push('/login' as any)} // Navega a app/login.tsx
        >
          <Ionicons name="log-in-outline" size={20} color="#2563EB" />
          <Text style={styles.loginBtnText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.authButton, styles.registerBtn]} 
          onPress={() => router.push('/register' as any)} // Navega a app/register.tsx
        >
          <Ionicons name="person-add-outline" size={20} color="#FFFFFF" />
          <Text style={styles.registerBtnText}>Registro</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* TARJETA PRINCIPAL: Saldo (Diseño imagen) */}
        <View style={styles.mainCard}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.cardType}>Cuenta Principal</Text>
              <Text style={styles.cardNumber}>•••• 1234</Text>
            </View>
            <Ionicons name="eye-outline" size={24} color="#FFFFFF" />
          </View>
          
          <View style={styles.balanceContainer}>
            <Text style={styles.balanceLabel}>Saldo disponible</Text>
            <Text style={styles.balanceAmount}>$25,680.50</Text>
            <Text style={styles.actualBalance}>Saldo actual: $26,150.75</Text>
          </View>

          <View style={styles.cardActions}>
            <ActionItem icon="download-outline" label="Depositar" />
            <ActionItem icon="swap-horizontal-outline" label="Transferir" />
            <ActionItem icon="receipt-outline" label="Pagar" />
            <ActionItem icon="ellipsis-horizontal" label="Más" />
          </View>
        </View>

        {/* ACCIONES RÁPIDAS */}
        <SectionHeader title="Acciones rápidas" linkText="Personalizar" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickActions}>
          <QuickActionIcon icon="cellphone" label="Recargar" color="#2563EB" />
          <QuickActionIcon icon="grid" label="Servicios" color="#9333EA" />
          <QuickActionIcon icon="credit-card" label="Tarjetas" color="#10B981" />
        </ScrollView>

        {/* MIS CUENTAS */}
        <SectionHeader title="Mis cuentas" linkText="Ver todas" />
        <AccountItem title="Cuenta de Ahorros" number="5678" amount="$ 8,430.20" icon="piggy-bank" iconCol="#2563EB" />
        <AccountItem title="Cuenta Corriente" number="9012" amount="$ 15,250.35" icon="wallet" iconCol="#9333EA" />

      </ScrollView>

      {/* TAB BAR (Simulado) */}
      <View style={styles.tabBar}>
        <TabItem icon="home" label="Inicio" active />
        <TabItem icon="list" label="Cuentas" />
        <View style={styles.mainTabButton}>
          <Ionicons name="add" size={32} color="#FFFFFF" />
        </View>
        <TabItem icon="card" label="Tarjetas" />
        <TabItem icon="apps" label="Más" />
      </View>
    </SafeAreaView>
  );
};

// --- 4. ESTILOS ---

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    marginBottom: 15,
  },
  userInfo: { flexDirection: 'row', alignItems: 'center' },
  profileBadge: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: { color: '#FFF', fontWeight: 'bold' },
  welcomeTextContainer: { marginLeft: 12 },
  welcomeTitle: { fontSize: 18, fontWeight: 'bold', color: '#0F172A' },
  welcomeSubtitle: { fontSize: 13, color: '#64748B' },
  headerIcons: { flexDirection: 'row' },
  iconButton: { marginLeft: 15 },
  dotNotification: {
    position: 'absolute', top: 2, right: 2,
    width: 8, height: 8, borderRadius: 4, backgroundColor: '#EF4444',
  },
  
  // Estilos de los nuevos botones de navegación
  authNavigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  authButton: {
    flex: 1,
    flexDirection: 'row',
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  loginBtn: { backgroundColor: '#EFF6FF', borderWidth: 1, borderColor: '#DBEAFE' },
  registerBtn: { backgroundColor: '#2563EB' },
  loginBtnText: { color: '#2563EB', fontWeight: '600' },
  registerBtnText: { color: '#FFFFFF', fontWeight: '600' },

  scrollContent: { paddingHorizontal: 20, paddingBottom: 100 },
  mainCard: {
    backgroundColor: '#1E40AF',
    borderRadius: 24,
    padding: 25,
    marginBottom: 25,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  cardType: { color: '#DBEAFE', fontSize: 14 },
  cardNumber: { color: '#FFF', fontSize: 14, fontWeight: '600' },
  balanceContainer: { marginVertical: 20 },
  balanceLabel: { color: '#DBEAFE', fontSize: 14 },
  balanceAmount: { color: '#FFF', fontSize: 32, fontWeight: 'bold' },
  actualBalance: { color: '#DBEAFE', fontSize: 12, marginTop: 5 },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 20,
  },
  actionItem: { alignItems: 'center' },
  actionLabel: { color: '#FFF', fontSize: 12, marginTop: 8 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#0F172A' },
  sectionLink: { color: '#64748B', fontSize: 13 },
  quickActions: { flexDirection: 'row', marginBottom: 25 },
  quickActionItem: { alignItems: 'center', marginRight: 25 },
  quickActionCircle: { width: 55, height: 55, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  quickActionLabel: { marginTop: 8, fontSize: 12, color: '#475569' },
  accountItem: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#FFF', padding: 15, borderRadius: 16, marginBottom: 12,
  },
  accountLead: { flexDirection: 'row', alignItems: 'center' },
  accIcon: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  accTitle: { fontSize: 14, fontWeight: '600', color: '#1E293B', marginLeft: 12 },
  accNumber: { fontSize: 12, color: '#94A3B8', marginLeft: 12 },
  accAmount: { fontSize: 15, fontWeight: 'bold', color: '#1E293B' },
  tabBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    height: 70, backgroundColor: '#FFF', flexDirection: 'row',
    justifyContent: 'space-around', alignItems: 'center',
    borderTopWidth: 1, borderTopColor: '#F1F5F9', paddingBottom: 10,
  },
  tabItem: { alignItems: 'center' },
  tabLabel: { fontSize: 10, color: '#94A3B8', marginTop: 4 },
  tabLabelActive: { color: '#2563EB' },
  mainTabButton: {
    width: 55, height: 55, borderRadius: 27.5,
    backgroundColor: '#2563EB', marginTop: -35,
    justifyContent: 'center', alignItems: 'center',
    elevation: 4,
  }
});

export default HomeScreen;