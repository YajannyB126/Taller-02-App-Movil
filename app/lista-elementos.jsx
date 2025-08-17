import React, { useState, useEffect } from "react";
import { View, ScrollView, Image } from "react-native";
import { Text, TextInput, Button } from "react-native-paper";
import { useRouter } from "expo-router";
import datos from "./assets/datos.json"; // tu archivo JSON

export default function Lista() {
  const router = useRouter();
  const [textoBuscar, setTextoBuscar] = useState("");
  const [mostrarElemento, setMostrarElemento] = useState(datos); // <- cambio aquí

  // Filtrar elementos cada vez que cambie textoBuscar
  useEffect(() => {
    const filtrados = datos.filter((item) =>
      item.titulo.toLowerCase().includes(textoBuscar.toLowerCase())
    );
    setMostrarElemento(filtrados); // <- cambio aquí
  }, [textoBuscar]);

  return (
    <ScrollView>
      <View style={{ flex: 1, padding: 20, backgroundColor: "#ffffffff" }}>
        <Text
          style={{
            fontSize: 24,
            fontWeight: "bold",
            marginBottom: 15,
            marginTop: 10,
          }}
        >
          Lista
        </Text>

        <TextInput
          placeholder="Buscar"
          mode="outlined"
          value={textoBuscar}
          onChangeText={setTextoBuscar}
          style={{
            backgroundColor: "#f4f7ffff",
            marginBottom: 20,
            height: 45,
            justifyContent: "center",
          }}
          left={<TextInput.Icon icon="magnify" />}
        />

        {mostrarElemento.map((item) => ( // <- cambio aquí
          <View
            key={item.id}
            style={{
              flexDirection: "row",
              alignItems: "flex-start",
              marginBottom: 25,
            }}
          >
            <View
              style={{
                width: 50,
                height: 50,
                borderRadius: 10,
                backgroundColor: "#5f8de2",
                justifyContent: "center",
                alignItems: "center",
                marginRight: 10,
                marginTop: 4,
              }}
            >
              {item.urlImagen ? (
                <Image
                  source={{ uri: item.urlImagen }}
                  style={{ width: 55, height: 55, borderRadius: 10 }}
                />
              ) : null}
            </View>

            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "bold", fontSize: 16 }}>
                {item.titulo}
              </Text>
              <Text style={{ fontSize: 13, color: "#555", marginBottom: 6 }}>
                {item.descripcion}
              </Text>
              <Button
                mode="contained"
                compact
                style={{
                  alignSelf: "flex-end",
                  backgroundColor: "#5f8de2",
                  width: 70,
                  height: 40,
                  borderRadius: 5,
                }}
                labelStyle={{ fontSize: 12, color: "white" }}
                onPress={() => router.push(`/detalle-elemento?titulo=${item.titulo}&descripcion=${item.descripcion}&imagen=${item.urlImagen}&id=${item.id}`)}
              >
                Acción
              </Button>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}