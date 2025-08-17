import React from "react";
import { ScrollView, View } from "react-native";
import { List, Text, Avatar, IconButton } from "react-native-paper";

export default function ListaServicios() {
  const servicios = [
    {
      id: 1,
      title: "Servicio de Notificación Telefónica",
      description:
        "Abrir servicios telefónicos para alertas de dispositivos para mejorar la notificación en tiempo real",
      icon: "phone",
      backgroundColor: "#4CAF50",
      borderRadius: 6,
    },
    {
      id: 2,
      title: "Protección inteligente",
      description:
        "Aplicación de alarma para el hogar, protegiendo la seguridad de tu hogar",
      icon: "shield-check",
      backgroundColor: "#2196F3",
      borderRadius: 30,
    },
    {
      id: 3,
      title: "Compras",
      description:
        "Encuentra rápidamente productos y marcas, descubre más productos inteligentes",
      icon: "shopping",
      backgroundColor: "#FF9800",
      borderRadius: 30,
    },
    {
      id: 4,
      title: "Maestro de Iluminación",
      description:
        "Proporcione soluciones de iluminación personalizadas e inteligentes basadas en IA",
      icon: "lightbulb-on-outline",
      backgroundColor: "#9C27B0",
      borderRadius: 30,
    },
    {
      id: 5,
      title: "Asistente de voz de terceros",
      description:
        "Utiliza altavoces inteligentes, asistentes y más para controlar el hogar",
      icon: "microphone",
      backgroundColor: "#03A9F4",
      borderRadius: 30,
    },
  ];

  const handleServicePress = (servicio) => {
    console.log(`Servicio seleccionado: ${servicio.title}`);
    // Aquí puedes agregar la lógica de navegación o cualquier otra acción
  };

  return (
    <ScrollView style={{ flex: 1, padding: 6, backgroundColor: "#ffffffff" }}>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          marginTop: 20,
        }}
      >
        <View>
          <IconButton icon="home" size={28} />
        </View>

        <View style={{ marginLeft: 250 }}>
          <IconButton icon="cog-outline" size={28} />
        </View>
      </View>

      <View style={{ flex: 1, padding: 20 }}>
        <Text
          variant="headlineMedium"
          style={{
            textAlign: "left",
            marginBottom: 20,
            fontWeight: "bold",
            fontSize: 24,
          }}
        >
          Lista de servicios
        </Text>

        {servicios.map((servicio) => (
          <List.Item
            key={servicio.id}
            style={{ marginBottom: 10 }}
            title={servicio.title}
            titleStyle={{ fontWeight: "bold" }}
            description={servicio.description}
            left={() => (
              <Avatar.Icon
                icon={servicio.icon}
                size={servicio.id === 1 ? 55 : 60}
                style={{
                  backgroundColor: servicio.backgroundColor,
                  borderRadius: servicio.borderRadius,
                }}
              />
            )}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => handleServicePress(servicio)}
          />
        ))}
      </View>
    </ScrollView>
  );
}
