import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import datos from "./assets/datos.json";

export default function HomeScreen() {
  const [tabActivo, setTabActivo] = useState("Inicio");
  const [datosLista, setDatosLista] = useState(datos);

  return (
    <View style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <ScrollView style={{ flex: 1, paddingHorizontal: 15 }}>
        
        {/* Título */}
        <Text style={{ fontSize: 20, fontWeight: "bold", marginTop: 40, marginBottom: 15 }}>
          Home
        </Text>

        {/* Botones de navegación */}
        <View style={{ flexDirection: "row", marginBottom: 20 }}>
          <TouchableOpacity
            style={{
              paddingVertical: 6,
              paddingHorizontal: 14,
              backgroundColor: tabActivo === "Inicio" ? "#5f8de2" : "#ecf0f1",
              borderRadius: 8,
              marginRight: 8,
              width: 100,
              height: 40,
              justifyContent: "center",
              alignItems: "center",
            }}
            onPress={() => setTabActivo("Inicio")}
          >
            <Text style={{ color: tabActivo === "Inicio" ? "#fff" : "#2c3e50" }}>
              Inicio
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              paddingVertical: 6,
              paddingHorizontal: 14,
              backgroundColor: tabActivo === "Buscar" ? "#5f8de2" : "#ecf0f1",
              borderRadius: 8,
              marginRight: 8,
              width: 100,
              height: 40,
              justifyContent: "center",
              alignItems: "center",
            }}
            onPress={() => setTabActivo("Buscar")}
          >
            <Text style={{ color: tabActivo === "Buscar" ? "#fff" : "#2c3e50" }}>
              Buscar
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ alignItems: "center" }}>
          <Image
            source={require('./assets/img/home.jpg')}
            style={{ width: '70%', height: 240, borderRadius: 80, marginBottom: 20,  }}
          
          />
        </View>

        {/* Lista de elementos */}
        {datosLista.map((item, index) => (
          <View key={item.id} style={{ flexDirection: "row", paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: "#e0e0e0" }}>
            
            <Image
              source={{ uri: item.urlImagen }}
              style={{ 
                width: 70, 
                height: 70, 
                marginRight: 15, 
                borderRadius: 6,
                backgroundColor: "#f0f0f0" // Color de fondo mientras carga
              }}
              onError={(error) => {
                console.log(`Error cargando imagen para ${item.titulo}:`, error);
              }}
              onLoadStart={() => {
                console.log(`Iniciando carga de imagen: ${item.titulo}`);
              }}
              onLoadEnd={() => {
                console.log(`Imagen cargada: ${item.titulo}`);
              }}
            />
            
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "bold", fontSize: 16, color: "#000", marginBottom: 5 }}>
                {item.titulo}
              </Text>

              <Text style={{ color: "#555", fontSize: 13, marginVertical: 4 }}>
                {item.mostrarTodo ? item.descripcion : `${item.descripcion.substring(0, 30)}...`}
              </Text>

              <TouchableOpacity
                style={{ alignSelf: "flex-end", marginTop: 8 }}
                onPress={() => {
                  const nuevaLista = [...datosLista];
                  nuevaLista[index].mostrarTodo = !nuevaLista[index].mostrarTodo;
                  setDatosLista(nuevaLista);
                }}
              >
                <Text style={{ color: "#5f8de2", fontWeight: "500", fontSize: 13 }}>
                  {item.mostrarTodo ? "Ver menos" : "Ver más"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Espacio para que el contenido no quede detrás de la navegación */}
        <View style={{ height: 80 }} />

      </ScrollView>

      {/* Navegación inferior */}
      <View style={{
        flexDirection: "row",
        justifyContent: "space-around",
        paddingVertical: 10,
        borderTopWidth: 1,
        borderTopColor: "#ccc",
        backgroundColor: "#fff",
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
      }}>
        <TouchableOpacity>
          <Icon name="home-outline" size={26} color="#2c3e50" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Icon name="magnify" size={26} color="#2c3e50" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Icon name="bell-outline" size={26} color="#2c3e50" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Icon name="account-outline" size={26} color="#2c3e50" />
        </TouchableOpacity>
      </View>
    </View>
  );
}