import { View, ScrollView, Image } from "react-native";
import { Text, Button } from "react-native-paper";
import { useLocalSearchParams } from "expo-router";
import datos from "./assets/datos.json";

export default function DetalleElemento() {
  // ✅ RECIBIMOS LA INFO QUE ENVIAMOS DESDE LA LISTA
  const parametros = useLocalSearchParams();
  
  // ✅ EXTRAEMOS LA INFO DE FORMA SIMPLE
  const titulo = parametros.titulo;
  const descripcion = parametros.descripcion;
  const imagen = parametros.imagen;

  // ✅ VERIFICAMOS SI VIENE INFO ESPECÍFICA
  const tieneElementoEspecifico = titulo && descripcion && imagen;

  // ✅ SI NO VIENE INFO ESPECÍFICA, USAMOS EL PRIMER ELEMENTO DEL JSON
  const elementoAMostrar = tieneElementoEspecifico 
    ? { titulo, descripcion, imagen: imagen }
    : { 
        titulo: datos[0]?.titulo || "Elemento por defecto",
        descripcion: datos[0]?.descripcion || "Descripción por defecto",
        imagen: datos[0]?.urlImagen || "https://via.placeholder.com/300x300"
      };

  return (
    <ScrollView>
      <View style={{ flex: 1, padding: 20 }}>
        
        {/* ✅ SIEMPRE MOSTRAMOS UN ELEMENTO ESPECÍFICO */}
        <Image
          source={{ uri: elementoAMostrar.imagen }}
          style={{
            width: "80%",
            height: 300,
            alignSelf: "center",
            borderRadius: 8,
            backgroundColor: "#f0f0f0"
          }}
        />

        <View style={{ width: "80%", alignSelf: "center", marginTop: 20 }}>
          <Text style={{ fontSize: 24, fontWeight: "bold" }}>
            {elementoAMostrar.titulo}
          </Text>
          
          <Text style={{ fontSize: 25, marginTop: 5 }}>
            $49,99
          </Text>
          
          <Text style={{ fontSize: 16, marginTop: 16 }}>
            {elementoAMostrar.descripcion}
          </Text>
        </View>

        <Button
          mode="contained"
          style={{
            backgroundColor: "#5f8de2",
            margin: 20,
            width: "80%",
            alignSelf: "center",
          }}
          onPress={() => console.log(`Acción para: ${elementoAMostrar.titulo}`)}
        >
          Acción
        </Button>

      </View>
    </ScrollView>
  );
}