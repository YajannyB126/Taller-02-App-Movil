import React, { useState } from 'react';
import { View, Alert } from 'react-native';
import { ScrollView } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import usuarios from "./assets/usuarios.json";

export default function FormularioRegistro() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [confirmContrasena, setConfirmContrasena] = useState("");
  const [showContrasena, setShowContrasena] = useState(false);
  const [showConfirmContrasena, setShowConfirmContrasena] = useState(false);

  const registrarUsuario = () => {
    if (!nombre || !correo || !contrasena || !confirmContrasena) {
      Alert.alert('Error', 'Todos los campos son obligatorios. ');
      return;
    }

    const usuarioExistente = usuarios.find(u => u.email.toLowerCase() === correo.toLowerCase());
    if (usuarioExistente) {
      Alert.alert('Error', 'Este correo ya está registrado.');
      return;
    }

    if (contrasena !== confirmContrasena) {
      Alert.alert('Error', 'Las contraseñas no coinciden.');
      return;
    }

    const nuevoUsuario = {
      id: usuarios.length + 1,
      nombre,
      email: correo,
      clave: contrasena
    };

    usuarios.push(nuevoUsuario);
     setNombre("");
    setCorreo("");
    setContrasena("");
    setConfirmContrasena("");
    setShowContrasena(false);
    setShowConfirmContrasena(false);
    Alert.alert('Éxito', 'Usuario registrado con éxito.');
  };

  return (
    <ScrollView style={{ backgroundColor: "white" }}>
      <View style={{ flex: 1, justifyContent: "center", padding: 35 }}>
        <Text
          variant="displaySmall"
          style={{
            marginBottom: 25,
            height: 45,
            fontSize: 34,
            marginTop: 20,
            fontWeight: "bold",
          }}
        >
          Registro
        </Text>

        <Text variant="bodyLarge" style={{ marginBottom: 5 }}>
          Nombre
        </Text>
        <TextInput
          left={<TextInput.Icon icon="account" color="#5f8de2" />}
          mode="outlined"
          outlineColor="#b1afafff"
          style={{
            marginBottom: 18,
            height: 50,
            fontSize: 16,
            backgroundColor: "#ffffff",
          }}
          value={nombre}
          onChangeText={setNombre}
          autoCapitalize="none"
        />

        <Text variant="bodyLarge" style={{ marginBottom: 5 }}>
          Correo electrónico
        </Text>
        <TextInput
          left={<TextInput.Icon icon="email" color="#5f8de2" />}
          mode="outlined"
          outlineColor="#b1afafff"
          style={{
            marginBottom: 18,
            height: 50,
            fontSize: 16,
            backgroundColor: "#ffffff",
          }}
          value={correo}
          onChangeText={setCorreo}
          autoCapitalize="none"
        />

        <Text variant="bodyLarge" style={{ marginBottom: 5 }}>
          Contraseña
        </Text>
        <TextInput
          left={<TextInput.Icon icon="lock" color="#5f8de2" />}
          right={<TextInput.Icon icon={showContrasena ? "eye-off" : "eye"} onPress={() => setShowContrasena(!showContrasena)} />}
          mode="outlined"
          outlineColor="#b1afafff"
          style={{
            marginBottom: 18,
            height: 50,
            fontSize: 16,
            backgroundColor: "#ffffff",
          }}
          value={contrasena}
          onChangeText={setContrasena}
          autoCapitalize="none"
          secureTextEntry={!showContrasena}
        />

        <Text variant="bodyLarge" style={{ marginBottom: 5 }}>
          Confirmar contraseña
        </Text>
        <TextInput
          left={<TextInput.Icon icon="lock" color="#5f8de2" />}
          right={<TextInput.Icon icon={showConfirmContrasena ? "eye-off" : "eye"} onPress={() => setShowConfirmContrasena(!showConfirmContrasena)} />}
          mode="outlined"
          outlineColor="#b1afafff"
          style={{
            marginBottom: 18,
            height: 50,
            fontSize: 16,
            backgroundColor: "#ffffff",
          }}
          value={confirmContrasena}
          onChangeText={setConfirmContrasena}
          autoCapitalize="none"
          secureTextEntry={!showConfirmContrasena}
        />

        <Button
          mode="contained"
          style={{
            backgroundColor: "#5f8de2",
            borderRadius: 6,
            padding: 5,
            marginTop: 12,
          }}
          labelStyle={{ letterSpacing: 1, fontSize: 18 }}
          onPress={registrarUsuario}
        >
          Registrarse
        </Button>
      </View>
    </ScrollView>
  );
}