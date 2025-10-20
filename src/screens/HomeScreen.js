import React from 'react';
import { View, Text, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Gestión de Usuarios</Text>
      <Button title="Registrar Usuario" onPress={() => navigation.navigate('Register')} />
      <Button title="Ver Usuarios" onPress={() => navigation.navigate('Users')} />
    </View>
  );
}
