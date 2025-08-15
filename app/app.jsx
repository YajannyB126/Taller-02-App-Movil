import React from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { Stack, router } from 'expo-router';
import { List } from 'react-native-paper';

export default function App() {
  const items = [
    { titulo: 'Autor', icon: 'account', color: '#5f8de2ff', router: 'autor' },
    { titulo: 'Inicio de sesión', icon: 'lock', color: '#2c3e50', router: 'inicio-sesion' },
    { titulo: 'Pantalla principal', icon: 'home', color: '#f174bdff', router: 'pantalla-principal' },
    { titulo: 'Lista de elementos', icon: 'format-list-bulleted', color: '#e67e22', router: 'lista-elementos' },
    { titulo: 'Detalle de elemento', icon: 'information-outline', color: '#3498db', router: 'detalle-elemento' },
    { titulo: 'Formulario de registro', icon: 'form-select', color: '#9b59b6', router: 'formulario-registro' },
    { titulo: 'Configuración', icon: 'cog-outline', color: '#7f8c8d', router: 'configuracion' },
    { titulo: 'Perfil de usuario', icon: 'account-outline', color: '#8e44ad', router: 'lista-usuarios' },
    { titulo: 'Lista de servicios', icon: 'briefcase-outline', color: '#f1c40f', router: 'lista-servicios' },
  ];

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Menú principal',
          headerShown: true,
          headerStyle: { backgroundColor: '#ffffffff' },
        }}
      />

      <View style={{ flex: 1, backgroundColor: '#f9f8ff', padding: 20 }}>
        <FlatList
          data={items}
          keyExtractor={(item) => item.router}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => router.push(`/${item.router}`)}
              activeOpacity={0.6}
              style={{
                backgroundColor: 'white',
                borderRadius: 10,
                marginBottom: 10,
                height: 60,
                justifyContent: 'center',
                marginTop: 1,
              }}
            >
              <List.Item
                title={item.titulo}
                titleStyle={{ fontSize: 16 }}
                left={(props) => (
                  <List.Icon {...props} icon={item.icon} color={item.color} />
                )}
                right={(props) => (
                  <List.Icon {...props} icon="chevron-right" color="#A5AEBC" />
                )}
              />
            </TouchableOpacity>
          )}
        />
      </View>
    </>
  );
}
