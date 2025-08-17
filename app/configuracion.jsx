import { router } from "expo-router";
import React, { useState } from "react";
import {
  View,
  ScrollView,
  Switch,
  Alert,
  TouchableOpacity,
} from "react-native";
import { Text, IconButton } from "react-native-paper";

export default function Configuracion() {
  const [notificacionesActivas, setNotificacionesActivas] = useState(true);

  // Función para mostrar alerta simple al tocar cada item
  const mostrarAlerta = (titulo, mensaje) => {
    Alert.alert(titulo, mensaje);
  };

  // Maneja el cambio en switch y muestra alerta
  const manejarNotificaciones = (valor) => {
    setNotificacionesActivas(valor);
    Alert.alert(
      "Notificaciones",
      valor ? "Notificaciones activadas" : "Notificaciones desactivadas"
    );
  };

  // Maneja botón cerrar sesión con alerta confirmación
  const manejarCerrarSesion = () => {
    Alert.alert("Cerrar Sesión", "¿Estás seguro de que deseas cerrar sesión?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Cerrar sesión",
        style: "destructive",
        onPress: () => router.push("/app"),
      },
    ]);
  };

  return (
    <ScrollView style={{ backgroundColor: "#fff" }}>
      <View style={{ padding: 20 }}>
        <View style={{ marginBottom: 30 }}>
          <Text style={{ fontSize: 32, fontWeight: "bold", paddingTop: 25 }}>
            Ajustes
          </Text>
        </View>

        {/* Cuenta */}
        <TouchableOpacity
          onPress={() =>
            mostrarAlerta("Cuenta", "Accediste a configuración de cuenta")
          }
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            padding: 15,
            borderWidth: 1,
            borderRadius: 10,
            borderColor: "#ccc",
            marginBottom: 10,
            backgroundColor: "#fff",
            alignItems: "center",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <IconButton icon="account" size={24} />
            <Text style={{ fontSize: 16 }}>Cuenta</Text>
          </View>
          <IconButton icon="chevron-right" size={24} 
          onPress={() => router.push("/perfil-usuario")}
          />
        </TouchableOpacity>

        {/* Notificaciones */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 15,
            borderWidth: 1,
            borderRadius: 10,
            borderColor: "#ccc",
            marginBottom: 10,
            backgroundColor: "#fff",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <IconButton icon="bell" size={24} />
            <Text style={{ fontSize: 16 }}>Notificaciones</Text>
          </View>
          <Switch
            value={notificacionesActivas}
            onValueChange={manejarNotificaciones}
          />
        </View>

        {/* Privacidad */}
        <TouchableOpacity
          onPress={() =>
            mostrarAlerta(
              "Privacidad",
              "Accediste a configuración de privacidad"
            )
          }
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            padding: 15,
            borderWidth: 1,
            borderRadius: 10,
            borderColor: "#ccc",
            marginBottom: 10,
            backgroundColor: "#fff",
            alignItems: "center",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <IconButton icon="lock" size={24} />
            <Text style={{ fontSize: 16 }}>Privacidad</Text>
          </View>
          <IconButton icon="chevron-right" size={24} />
        </TouchableOpacity>

        {/* Seguridad */}
        <TouchableOpacity
          onPress={() =>
            mostrarAlerta("Seguridad", "Accediste a configuración de seguridad")
          }
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            padding: 15,
            borderWidth: 1,
            borderRadius: 10,
            borderColor: "#ccc",
            marginBottom: 10,
            backgroundColor: "#fff",
            alignItems: "center",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <IconButton icon="shield-lock" size={24} />
            <Text style={{ fontSize: 16 }}>Seguridad</Text>
          </View>
          <IconButton icon="chevron-right" size={24} />
        </TouchableOpacity>

        {/* Ayuda */}
        <TouchableOpacity
          onPress={() => mostrarAlerta("Ayuda", "Accediste al centro de ayuda")}
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            padding: 15,
            borderWidth: 1,
            borderRadius: 10,
            borderColor: "#ccc",
            marginBottom: 20,
            backgroundColor: "#fff",
            alignItems: "center",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <IconButton icon="help-circle" size={24} />
            <Text style={{ fontSize: 16 }}>Ayuda</Text>
          </View>
          <IconButton icon="chevron-right" size={24} />
        </TouchableOpacity>

        {/* Botón Cerrar sesión */}
        <TouchableOpacity
          onPress={manejarCerrarSesion}
          style={{
            backgroundColor: "#5f8de2",
            paddingVertical: 14,
            borderRadius: 10,
            marginTop: 10,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontSize: 18,
              fontWeight: "bold",
            }}
          >
            Cerrar sesión
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
