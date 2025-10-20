import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, RefreshControl } from 'react-native';
import { api } from '../services/api';

export default function UsersScreen({ navigation }) {
  const [usuarios, setUsuarios] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const cargarUsuarios = async () => {
    setRefreshing(true);
    try {
      const res = await api.get('/usuarios');
      setUsuarios(res.data);
    } catch (err) {
      console.error(err);
    }
    setRefreshing(false);
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button title="Volver al inicio" onPress={() => navigation.navigate('Home')} />

      <Text style={{ fontSize: 22, marginVertical: 10 }}>Lista de Usuarios</Text>

      <FlatList
        data={usuarios}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={cargarUsuarios} />
        }
        renderItem={({ item }) => (
          <View
            style={{
              padding: 15,
              borderBottomWidth: 1,
              borderColor: '#ccc',
              marginBottom: 5,
            }}
          >
            <Text style={{ fontWeight: 'bold' }}>{item.nombre}</Text>
            <Text>{item.email}</Text>
            <Text style={{ color: 'gray' }}>Rol: {item.rol}</Text>
          </View>
        )}
      />
    </View>
  );
}
