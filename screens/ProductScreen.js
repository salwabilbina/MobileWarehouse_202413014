import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
} from 'react-native';

const products = [
  {
    id: '1',
    code: 'BRG001',
    name: 'Laptop Lenovo',
    category: 'Elektronik',
    stock: 15,
  },
  {
    id: '2',
    code: 'BRG002',
    name: 'Keyboard Mechanical',
    category: 'Aksesoris',
    stock: 30,
  },
  {
    id: '3',
    code: 'BRG003',
    name: 'Mouse Wireless',
    category: 'Aksesoris',
    stock: 45,
  },
  {
    id: '4',
    code: 'BRG004',
    name: 'Monitor 24 Inch',
    category: 'Elektronik',
    stock: 12,
  },
  {
    id: '5',
    code: 'BRG005',
    name: 'Printer Epson',
    category: 'Elektronik',
    stock: 10,
  },
  {
    id: '6',
    code: 'BRG006',
    name: 'Headset Gaming',
    category: 'Aksesoris',
    stock: 25,
  },
  {
    id: '7',
    code: 'BRG007',
    name: 'Flashdisk 64 GB',
    category: 'Penyimpanan',
    stock: 80,
  },
  {
    id: '8',
    code: 'BRG008',
    name: 'Harddisk Eksternal 1 TB',
    category: 'Penyimpanan',
    stock: 18,
  },
  {
    id: '9',
    code: 'BRG009',
    name: 'Router WiFi',
    category: 'Jaringan',
    stock: 22,
  },
];

export default function ProductScreen() {

  const handleDetail = (item) => {
    Alert.alert(
      'Detail Barang',
      `Kode: ${item.code}\n\n` +
      `Nama: ${item.name}\n\n` +
      `Kategori: ${item.category}\n\n` +
      `Stok: ${item.stock}`
    );
  };

  const renderItem = ({ item }) => (
    <Pressable
      style={styles.card}
      onPress={() => handleDetail(item)}
    >

      <View style={styles.iconContainer}>
        <Text style={styles.icon}>📦</Text>
      </View>

      <View style={styles.info}>

        <Text style={styles.code}>
          {item.code}
        </Text>

        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.category}>
          {item.category}
        </Text>

      </View>

      <View style={styles.stockBox}>

        <Text style={styles.stockNumber}>
          {item.stock}
        </Text>

        <Text style={styles.stockText}>
          stok
        </Text>

      </View>

    </Pressable>
  );

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Data Barang
      </Text>

      <Text style={styles.subtitle}>
        Daftar barang yang tersedia di gudang
      </Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 20,
          paddingBottom: 30,
        }}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#faf8ff',
    paddingHorizontal: 20,
    paddingTop: 55,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#2d2a4a',
  },

  subtitle: {
    fontSize: 13,
    color: '#7b7a96',
    marginTop: 5,
  },

  card: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ece8fb',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#efeaff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon: {
    fontSize: 24,
  },

  info: {
    flex: 1,
    marginLeft: 13,
  },

  code: {
    fontSize: 10,
    fontWeight: '700',
    color: '#6d5bd0',
  },

  name: {
    fontSize: 14,
    fontWeight: '800',
    color: '#2d2a4a',
    marginTop: 2,
  },

  category: {
    fontSize: 11,
    color: '#7b7a96',
    marginTop: 3,
  },

  stockBox: {
    alignItems: 'center',
    marginLeft: 10,
  },

  stockNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#6d5bd0',
  },

  stockText: {
    fontSize: 10,
    color: '#7b7a96',
  },

});