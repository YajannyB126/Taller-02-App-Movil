import React from "react";
import { View, Text, Image, ScrollView } from "react-native";
import { List } from "react-native-paper";
import { Alert, Linking } from "react-native";

export default function AuthorScreen() {
  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        backgroundColor: "#ffffffff",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Image
        source={require("./assets/img/autora-yaja.png")}
        style={{
          width: 200,
          height: 200,
          borderRadius: 100,
          marginBottom: 20,
          borderWidth: 2,
          borderColor: "#c1c7d3ff",
          marginTop: 20,
        }}
      />

      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 5,
          textAlign: "center",
        }}
      >
        Yajanny Mena Berrio
      </Text>

      <Text
        style={{
          fontSize: 16,
          color: "#777",
          marginBottom: 5,
          textAlign: "center",
        }}
      >
        Desarrolladora de Software
      </Text>

      <View style={{ marginBottom: 15, paddingHorizontal: 20 }}>
        <Text
          style={{
            fontSize: 14,
            color: "#444444ff",
            textAlign: "center",
            lineHeight: 20,
          }}
        >
          Estudiante de{" "}
          <Text style={{ fontWeight: "bold" }}>
            Ingeniería de Telecomunicaciones e Informática
          </Text>{" "}
          - VII semestre{"\n"}
          <Text style={{ color: "#214119ff", fontWeight: "bold" }}>
            Universidad Tecnológica del Chocó "Diego Luis Córdoba"
          </Text>
        </Text>
      </View>

      <Text
        style={{
          fontSize: 14,
          color: "#444444ff",
          textAlign: "center",
          marginHorizontal: 20,
          marginBottom: 30,
        }}
      >
        Apasionada por la tecnología y el desarrollo de soluciones digitales que
        generen impacto positivo.
      </Text>

      <View style={{ width: "100%", padding: 12 }}>
        <List.Item
          style={{
            backgroundColor: "white",
            borderRadius: 10,
            marginBottom: 10,
          }}
          title="GitHub"
          description="https://github.com/YajannyB126"
          left={(props) => <List.Icon {...props} icon="github" color="#000" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
           onPress={() =>
    Alert.alert(
      "Ir a GitHub",
      "¿Deseas abrir tu navegador para visitar mi perfil de GitHub?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Abrir", onPress: () => Linking.openURL("https://github.com/YajannyB126") }
      ]
    )
  }
        />

        <List.Item
          style={{
            backgroundColor: "white",
            borderRadius: 10,
            marginBottom: 10,
          }}
          title="LinkedIn"
          description="https://www.linkedin.com/in/yajanny-mena-berrio-224817282/"
          left={(props) => (
            <List.Icon {...props} icon="linkedin" color="#0e76a8" />
          )}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() =>
    Alert.alert(
      "Ir a LinkedIn",
      "¿Deseas abrir tu navegador para visitar mi perfil de LinkedIn?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Abrir", onPress: () => Linking.openURL("https://www.linkedin.com/in/yajanny-mena-berrio-224817282/") }
      ]
    )
  }
        />

        <List.Item
          style={{
            backgroundColor: "white",
            borderRadius: 10,
            marginBottom: 40,
          }}
          title="Correo"
          description="yajannymena95@gmail.com"
          left={(props) => (
            <List.Icon {...props} icon="email" color="#d44638" />
          )}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
           onPress={() =>
    Alert.alert(
      "Enviar un correo",
      "¿Deseas enviarme un correo para conversar?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Abrir", onPress: () => Linking.openURL("mailto:yajannymena95@gmail.com") }
      ]
    )
  }
        />
      </View>
    </ScrollView>
  );
}
