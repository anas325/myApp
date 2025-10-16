import React, { act, useState } from 'react';
import { View, Text, Image, StyleSheet, Button } from 'react-native';

export default function StudentCard() {
  const [active, setActive] = useState(true); 
  return (
    <View style={[styles.card, (active?styles.light:styles.dark)]}>
      {/* School Header */}
      <Text style={styles.schoolName}>EMSI</Text>

      {/* Profile Section */}
      <Image
        source={require('./assets/elon.jpg')}
        style={styles.photo}
      />

      {/* Info Section */}
      <Text style={[styles.name, (active?styles.light:styles.dark)]}>Anas Wardi</Text>
      <Text style={[styles.info, (active?styles.light:styles.dark)]}>ID: 2025001</Text>
      <Text style={[styles.info, (active?styles.light:styles.dark)]}>Department: Computer Science</Text>
      <Text style={[styles.info, (active?styles.light:styles.dark)]}>{(active?"oui":"non")}</Text>
      <Button title="change" onPress={() => setActive(!active)} />

      {/* QR Placeholder */}
      <View style={styles.qrBox}>
        <Text style={styles.qrText}>[ QR CODE ]</Text>
      </View>

      <Text style={[styles.footer, (active?styles.light:styles.dark)]}>Valid for 2025 Academic Year</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 300,
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 5,
    elevation: 4,
    marginTop : 100,
  },
  schoolName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2a5d9f',
    marginBottom: 10,
  },
  photo: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginVertical: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
  },
  info: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
  qrBox: {
    width: 90,
    height: 90,
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  qrText: {
    fontSize: 12,
    color: '#555',
  },
  footer: {
    fontSize: 12,
    color: '#666',
    marginTop: 16,
  },
  light:{
    backgroundColor:'white',
    color:"black"
  },
  dark:{
    backgroundColor:"gray",
    color:"white"
  }
});
