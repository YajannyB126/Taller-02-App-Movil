import React from 'react';
import { View, ScrollView, Alert } from 'react-native';
import { Text, Button, Avatar } from 'react-native-paper';
import { useRouter, useLocalSearchParams } from 'expo-router'; 
import usuarios from "./assets/usuarios.json"; 

export default function PerfilUsuario() {
  const router = useRouter();
  const { id } = useLocalSearchParams(); 
  
  const usuarioEncontrado = usuarios.find(user => user.id.toString() === id);

  if (!usuarioEncontrado) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Usuario no encontrado. Algo salió mal.</Text>
      </View> 
    );
  }

  const showAlert = (title, message, call) => {
    Alert.alert(title, message, [
      { text: "Cancelar", style: "cancel" },
      { text: "Continuar", onPress: call }
    ]);
  };

  return (
    <ScrollView>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 20,
          marginTop: 10,
        }}
      >
        <Avatar.Icon
          size={170}
          icon="account"
          style={{ marginBottom: 20, backgroundColor: "#c2d1ebff" }}
        />

        <Text
          variant="headlineMedium"
          style={{ fontWeight: "bold", marginBottom: 4 }}
        >
          {usuarioEncontrado.nombre}
        </Text>

        <Text variant="bodyMedium" style={{ color: "#555", marginBottom: 6 }}>
          {usuarioEncontrado.email}
        </Text>

        <Text variant="bodyMedium" style={{ color: "#555", marginBottom: 6 }}>
          {usuarioEncontrado.telefono}
        </Text>

        <Text variant="bodyMedium" style={{ color: "#555", marginBottom: 6 }}>
          {usuarioEncontrado.direccion}
        </Text>

        <Text variant="bodyMedium" style={{ color: "#555", marginBottom: 30 }}>
          {usuarioEncontrado.rol}
        </Text>

        <Button
          labelStyle={{ color: "#221f22ff", fontSize: 16 }}
          icon="account-edit"
          mode="outlined"
          style={{ width: "100%", marginBottom: 14, borderRadius: 11, height: 50, flexDirection: 'row', justifyContent: 'flex-start' }}
          onPress={() => showAlert(
            "Editar perfil",
            "¿Deseas editar el perfil de este usuario?",
          )}
        >
          Editar perfil
        </Button>

        <Button
          labelStyle={{ color: "#1f2022ff", fontSize: 16 }}
          icon="bell"
          mode="outlined"
          style={{ width: "100%", marginBottom: 14, borderRadius: 11, height: 50, flexDirection: 'row', justifyContent: 'flex-start' }}
          onPress={() => showAlert(
            "Notificaciones",
            "¡Nuevo producto disponible! - \"Pulsera Wayuu Arcoíris\".",
          )}
        >
          Notificaciones
        </Button>

        <Button
          labelStyle={{ color: "#1f2022ff", fontSize: 16 }}
          icon="cog"
          mode="outlined"
          style={{ width: "100%", marginBottom: 14, borderRadius: 11, height: 50, flexDirection: 'row', justifyContent: 'flex-start' }}
          onPress={() => showAlert(
            "Configuración",
            "¿Deseas acceder a la configuración?",
            () => router.push('/configuracion')
          )}
        >
          Configuración
        </Button>

        <Button
          labelStyle={{ color: "#1f2022ff", fontSize: 16 }}
          icon="help-circle"
          mode="outlined"
          style={{ width: "100%", marginBottom: 14, borderRadius: 11, height: 50, flexDirection: 'row', justifyContent: 'flex-start' }}
          onPress={() => showAlert(
            "Ayuda",
            "Acepta términos y condiciones para recibir información adicional.",
          )}
        >
          Ayuda
        </Button>

        <Button
          mode="text"
          textColor="#5f8de2"
          labelStyle={{ fontSize: 18, marginTop: 10, fontWeight: 'bold' }}
          onPress={() =>
            Alert.alert(
              "Cerrar sesión",
              "¿Estás seguro de que deseas cerrar sesión?",
              [
                { text: "Cancelar", style: "cancel" },
                { text: "Cerrar sesión", onPress: () => console.log("Sesión cerrada") }
              ]
            )
          }
        >
          Cerrar sesión
        </Button>
      </View>
    </ScrollView>
  );
}
