import React, { useState } from "react";
import { View, ScrollView, Alert } from "react-native";
import { Text, TextInput, Button, Divider } from "react-native-paper";
import usuarios from "./assets/usuarios.json";

export default function Configuracion() {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mostrarContrasena, setMostrarContrasena] = useState(false);

  const validarUsuario = () => {
    const correoLimpio = correo.trim().toLowerCase();
    const contrasenaLimpia = contrasena.trim();

    if (!correoLimpio) {
      Alert.alert("Error", "Por favor ingresa tu correo.");
      return;
    }

    if (!contrasenaLimpia) {
      Alert.alert("Error", "Por favor ingresa tu contraseña.");
      return;
    }

    const usuarioEncontrado = usuarios.find(
      (u) => u.email.trim().toLowerCase() === correoLimpio
    );

    if (!usuarioEncontrado) {
      Alert.alert("Error", "El usuario no existe.");
      return;
    }

    if (usuarioEncontrado.clave !== contrasenaLimpia) {
      Alert.alert("Error", "Datos de acceso incorrectos.");
      return;
    }

    Alert.alert("Acceso correcto", `Bienvenido, ${usuarioEncontrado.nombre}`);
  };

  return (
    <ScrollView style={{ backgroundColor: "#ffffff" }}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 20,
          backgroundColor: "#ffffff",
        }}
      >
        <View style={{ alignItems: "center", marginBottom: 30 }}>
          <Text
            variant="headlineMedium"
            style={{ fontWeight: "bold", marginTop: 45 }}
          >
            INICIAR SESIÓN
          </Text>
        </View>

        <TextInput
          label="Correo electrónico"
          value={correo}
          onChangeText={setCorreo}
          left={<TextInput.Icon icon="email" color="#5f8de2" />}
          mode="outlined"
          outlineColor="#9e8f8fff"
          style={{
            marginBottom: 10,
            backgroundColor: "#fff",
            width: "100%",
            marginTop: 10,
          }}
        />

        <TextInput
          label="Contraseña"
          value={contrasena}
          onChangeText={setContrasena}
          left={<TextInput.Icon icon="lock" color="#5f8de2" />}
          right={
            <TextInput.Icon
              icon={mostrarContrasena ? "eye-off" : "eye"}
              onPress={() => setMostrarContrasena(!mostrarContrasena)}
            />
          }
          mode="outlined"
          outlineColor="#c0babaff"
          secureTextEntry={!mostrarContrasena}
          style={{ marginBottom: 10, backgroundColor: "#fff", width: "100%" }}
        />

        <Text
          variant="labelMedium"
          style={{
            textAlign: "right",
            marginTop: 11,
            marginBottom: 30,
            color: "#131b68ff",
            alignSelf: "flex-end",
            fontSize: 14,
          }}
        >
          ¿Olvidaste tu contraseña?
        </Text>

        <Button
          mode="contained"
          buttonColor="#5f8de2"
          style={{
            paddingVertical: 6,
            borderRadius: 8,
            marginBottom: 30,
            width: "100%",
          }}
          onPress={validarUsuario}
        >
          INICIAR SESIÓN
        </Button>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 25,
            width: "100%",
          }}
        >
          <Divider
            style={{ flex: 1, height: 1, backgroundColor: "#d6ceceff" }}
          />
          <View
            style={{
              width: 12,
              height: 12,
              borderRadius: 10,
              backgroundColor: "#ffffff",
              border: "3px solid #9c9999ff",
              marginHorizontal: 10,
            }}
          />
          <Divider
            style={{ flex: 1, height: 1, backgroundColor: "#d6ceceff" }}
          />
        </View>

        <Button
          mode="outlined"
          icon={() => (
            <View style={{ width: 18, height: 18, alignItems: 'center', justifyContent: 'center' }}>
              <View style={{
                width: 16,
                height: 16,
                borderRadius: 8,
                overflow: 'hidden'
              }}>
                {/* Parte ROJA (arriba izquierda) */}
                <View style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: 8,
                  height: 8,
                  backgroundColor: '#ea4335',
                  borderTopLeftRadius: 8,
                }} />
                
                {/* Parte AMARILLA (arriba derecha) */}
                <View style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: 8,
                  height: 5.5,
                  backgroundColor: '#fbbc05',
                  borderTopRightRadius: 8,
                }} />
                
                {/* Parte VERDE (abajo izquierda) */}
                <View style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: 8,
                  height: 8,
                  backgroundColor: '#34a853',
                  borderBottomLeftRadius: 8,
                }} />
                
                {/* Parte AZUL (abajo derecha) */}
                <View style={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  width: 8,
                  height: 8,
                  backgroundColor: '#4285f4',
                  borderBottomRightRadius: 8,
                }} />
                
                {/* Círculo blanco en el centro para hacer la "G" */}
                <View style={{
                  position: 'absolute',
                  top: 4,
                  left: 4,
                  width: 8,
                  height: 8,
                  backgroundColor: '#ffffff',
                  borderRadius: 4,
                }} />
                
                {/* Barra azul que completa la letra "G" */}
                <View style={{
                  position: 'absolute',
                  top: 6.5,
                  right: 4,
                  width: 4,
                  height: 3,
                  backgroundColor: '#4285f4',
                }} />
              </View>
            </View>
          )}
          onPress={() => console.log("Iniciar con Google")}
          textColor="#000000"
          style={{
            marginBottom: 10,
            backgroundColor: "#ffffff",
            borderColor: "#dadce0",
            borderRadius: 6,
            paddingVertical: 4,
            width: "100%",
            borderWidth: 1,
          }}
          labelStyle={{
            letterSpacing: 0,
            fontSize: 15,
            fontWeight: '600',
          }}
        >
          Iniciar sesión con Google
        </Button>

        <Button
          mode="outlined"
          icon="apple"
          onPress={() => console.log("Iniciar con Apple")}
          textColor="#000000"
      
          style={{
            marginBottom: 10,
            backgroundColor: "#ffffff",
            borderColor: "#d1d1d6",
            borderRadius: 6,
            padding: 4,
            width: "100%",
            borderWidth: 1,
      
          }}
          labelStyle={{
            letterSpacing: 0,
            fontSize: 15,
            fontWeight: '600',
          }}
        >
          Iniciar sesión con Apple
        </Button>
      </View>
    </ScrollView>
  );
}