import { View } from "react-native";
import { ScrollView, Image } from "react-native";
import { Text, Button } from "react-native-paper";
import { router } from 'expo-router';



export default function PantallaPrincipal() {
  return (
      <ScrollView>
        <View style={{ flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#ffffff" }}>
          <Text
            style={{
              fontSize: 36,
              fontWeight: "bold",
              alignItems: "center",
              marginTop: 50,
              textAlign: "center",
            }}
          >
            ¡Bienvenido!
          </Text>

          <Text style={{ fontSize: 16, textAlign: "center", marginTop: 10 }}>
            ¡Nos alegra tenerte aquí!
          </Text>

          <Image
            source={require("./assets/img/welcome.jpg")}
            style={{
              width: "100%",
              height: 350,
              alignSelf: "center",
              marginTop: 10,
              borderRadius: 20,
              marginBottom: 20,
              marginTop: 20,
            }}
          />

          <View
            style={{
              alignItems: "center",
              marginTop: 20,
              justifyContent: "center",
            }}
          >
            <Button
              labelStyle={{ color: "#ffffff", fontSize: 18 }}
              style={{
                backgroundColor: "#5f8de2",
                width: "80%",
                marginTop: 20,
                alignSelf: "center",
                fontSize: 20,
                borderRadius: 20,
              }}
              mode="contained"
              onPress={() => router.push('home')}
            >
              Empezar
            </Button>
          </View>
        </View>
      </ScrollView>
  
  );
}
