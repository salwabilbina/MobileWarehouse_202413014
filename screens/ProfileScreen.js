import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

// ===== DATA IDENTITAS (Tugas 2) =====
const NAMA = 'Salwa Bilbina';
const NIM = '202413014';
const PRODI = 'Sistem Informasi';
// ====================================

export default function ProfileScreen() {

  return (
    <ScrollView style={styles.container}>

      <View style={styles.profileHeader}>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {NAMA.charAt(0).toUpperCase()}
          </Text>
        </View>

        <Text style={styles.name}>
          {NAMA}
        </Text>

        <Text style={styles.nim}>
          {NIM}
        </Text>

        <Text style={styles.prodi}>
          {PRODI}
        </Text>

      </View>

      <View style={styles.card}>

        <Text style={styles.sectionTitle}>
          Informasi Akun
        </Text>

        <View style={styles.row}>
          <Text style={styles.label}>Nama</Text>
          <Text style={styles.value}>{NAMA}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>NIM</Text>
          <Text style={styles.value}>{NIM}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Program Studi</Text>
          <Text style={styles.value}>{PRODI}</Text>
        </View>

      </View>

      <View style={styles.card}>

        <Text style={styles.sectionTitle}>
          Tentang Aplikasi
        </Text>

        <Text style={styles.description}>
          Mobile Warehouse Management System
          merupakan aplikasi pembelajaran
          React Native yang dikembangkan
          secara bertahap.
        </Text>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#faf8ff',
    paddingHorizontal: 20,
    paddingTop: 55,
  },

  profileHeader: {
    alignItems: 'center',
    marginBottom: 25,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#8e7cf3',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  avatarText: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '800',
  },

  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#2d2a4a',
  },

  nim: {
    fontSize: 13,
    color: '#6d5bd0',
    marginTop: 4,
  },

  prodi: {
    fontSize: 13,
    color: '#7b7a96',
    marginTop: 3,
  },

  card: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ece8fb',
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2d2a4a',
    marginBottom: 15,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f1eefb',
  },

  label: {
    fontSize: 12,
    color: '#7b7a96',
  },

  value: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2d2a4a',
  },

  description: {
    fontSize: 13,
    lineHeight: 21,
    color: '#7b7a96',
  },

});