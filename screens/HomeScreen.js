import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';

// ===== DATA IDENTITAS (Tugas 2) =====
const NAMA = 'Salwa Bilbina';
const GUDANG = 'Gudang Salwa Mandiri';
// ====================================

export default function HomeScreen() {

  const handleNotification = () => {
    Alert.alert(
      'Notifikasi',
      'Belum ada notifikasi baru.'
    );
  };

  // Tugas 4: handler menu baru
  const handleLaporan = () => {
    Alert.alert(
      'Laporan',
      'Fitur laporan stok dan transaksi akan dikembangkan pada modul berikutnya.'
    );
  };

  const handleSupplier = () => {
    Alert.alert(
      'Supplier',
      'Fitur data supplier akan dikembangkan pada modul berikutnya.'
    );
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      <View style={styles.header}>

        <View>
          <Text style={styles.smallText}>
            MOBILE WAREHOUSE
          </Text>

          <Text style={styles.title}>
            Dashboard
          </Text>
        </View>

        <Pressable
          style={styles.notification}
          onPress={handleNotification}
        >
          <Text style={styles.notificationIcon}>
            🔔
          </Text>
        </Pressable>

      </View>

      <View style={styles.welcomeCard}>

        <Text style={styles.welcome}>
          Halo, {NAMA}!
        </Text>

        <Text style={styles.welcomeDescription}>
          Selamat datang di Mobile Warehouse
          Management System.
        </Text>

        <Text style={styles.warehouseName}>
          🏭 {GUDANG}
        </Text>


      </View>

      <Text style={styles.sectionTitle}>
        Ringkasan Gudang
      </Text>

      <View style={styles.statsContainer}>

        <View style={[styles.statCard, { backgroundColor: '#efeaff' }]}>
          <Text style={styles.statIcon}>📦</Text>
          <Text style={styles.statNumber}>248</Text>
          <Text style={styles.statLabel}>Barang</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: '#dff6ef' }]}>
          <Text style={styles.statIcon}>📥</Text>
          <Text style={styles.statNumber}>62</Text>
          <Text style={styles.statLabel}>Barang Masuk</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: '#ffe6ee' }]}>
          <Text style={styles.statIcon}>📤</Text>
          <Text style={styles.statNumber}>41</Text>
          <Text style={styles.statLabel}>Barang Keluar</Text>
        </View>

      </View>

      <Text style={styles.sectionTitle}>
        Menu Utama
      </Text>

      <View style={styles.menuContainer}>

        <Pressable style={styles.menuCard}>
          <Text style={styles.menuIcon}>📦</Text>
          <View>
            <Text style={styles.menuTitle}>Data Barang</Text>
            <Text style={styles.menuDescription}>
              Kelola data barang gudang
            </Text>
          </View>
        </Pressable>

        <Pressable style={styles.menuCard}>
          <Text style={styles.menuIcon}>🔄</Text>
          <View>
            <Text style={styles.menuTitle}>Transaksi</Text>
            <Text style={styles.menuDescription}>
              Kelola barang masuk dan keluar
            </Text>
          </View>
        </Pressable>

        <Pressable style={styles.menuCard}>
          <Text style={styles.menuIcon}>🕘</Text>
          <View>
            <Text style={styles.menuTitle}>Riwayat</Text>
            <Text style={styles.menuDescription}>
              Lihat riwayat transaksi
            </Text>
          </View>
        </Pressable>

        {/* Tugas 4 — Menu baru: Laporan */}
        <Pressable
          style={styles.menuCard}
          onPress={handleLaporan}
        >
          <Text style={styles.menuIcon}>📊</Text>
          <View>
            <Text style={styles.menuTitle}>Laporan</Text>
            <Text style={styles.menuDescription}>
              Lihat laporan stok dan transaksi
            </Text>
          </View>
        </Pressable>

        {/* Tugas 4 — Menu baru: Supplier */}
        <Pressable
          style={styles.menuCard}
          onPress={handleSupplier}
        >
          <Text style={styles.menuIcon}>🚚</Text>
          <View>
            <Text style={styles.menuTitle}>Supplier</Text>
            <Text style={styles.menuDescription}>
              Kelola data pemasok barang
            </Text>
          </View>
        </Pressable>

      </View>

      <View style={styles.infoCard}>

        <Text style={styles.infoTitle}>
          ℹ️ Informasi
        </Text>

        <Text style={styles.infoText}>
          Gunakan aplikasi ini untuk mengelola
          data barang dan aktivitas gudang
          secara lebih terstruktur.
        </Text>

      </View>

      <Text style={styles.footer}>
        Mobile Warehouse Management System
      </Text>

      <Text style={styles.version}>
        Modul 2 • React Native + Expo
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#faf8ff',
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 55,
    marginBottom: 20,
  },

  smallText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6d5bd0',
    letterSpacing: 1,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#2d2a4a',
    marginTop: 3,
  },

  notification: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ece8fb',
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationIcon: {
    fontSize: 20,
  },

  welcomeCard: {
    backgroundColor: '#8e7cf3',
    borderRadius: 18,
    padding: 22,
    marginBottom: 25,
  },

  welcome: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
  },

  welcomeDescription: {
    color: '#f1eeff',
    fontSize: 13,
    lineHeight: 20,
  },


  warehouseName: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2d2a4a',
    marginBottom: 14,
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },

  statCard: {
    width: '31%',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ece8fb',
    borderRadius: 15,
    paddingVertical: 17,
    alignItems: 'center',
  },

  statIcon: {
    fontSize: 24,
    marginBottom: 6,
  },

  statNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2d2a4a',
  },

  statLabel: {
    fontSize: 11,
    color: '#7b7a96',
    marginTop: 4,
    textAlign: 'center',
  },

  menuContainer: {
    marginBottom: 20,
  },

  menuCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ece8fb',
    borderRadius: 15,
    padding: 17,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  menuIcon: {
    fontSize: 27,
    marginRight: 15,
  },

  menuTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#2d2a4a',
  },

  menuDescription: {
    fontSize: 12,
    color: '#7b7a96',
    marginTop: 3,
  },

  infoCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ece8fb',
    borderRadius: 15,
    padding: 18,
    marginBottom: 25,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#2d2a4a',
    marginBottom: 8,
  },

  infoText: {
    fontSize: 13,
    color: '#7b7a96',
    lineHeight: 20,
  },

  footer: {
    textAlign: 'center',
    color: '#9a98b4',
    fontSize: 12,
  },

  version: {
    textAlign: 'center',
    color: '#b8b6cf',
    fontSize: 11,
    marginTop: 5,
    marginBottom: 30,
  },

});