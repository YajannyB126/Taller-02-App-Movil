import { useState } from 'react';
import { View, FlatList } from 'react-native';
import { List, Avatar, Searchbar } from 'react-native-paper';
import { useRouter } from 'expo-router';
import usuarios from "./assets/usuarios.json"; 

export default function ListaUsuarios() {
  const [filtro, setFiltro] = useState('');
  const router = useRouter();

  const usuariosFiltrados = usuarios.filter(usuario =>
    usuario.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
    usuario.email.toLowerCase().includes(filtro.toLowerCase()) ||
    usuario.rol.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Searchbar 
        style={{ marginBottom: 16, backgroundColor: '#dde6f5ff' }} 
        placeholder="Buscar usuario" 
        value={filtro}
        onChangeText={setFiltro}
      />

      <FlatList
        data={usuariosFiltrados}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <List.Item
            title={item.nombre}
            description={`${item.email} • ${item.rol}`}

            left={() => <Avatar.Text label={item.nombre[0]} size={40}  style={{ backgroundColor: '#8ea8d3ff' }} />}
            onPress={() =>
                  router.push({
                    pathname: "/perfil-usuario",
                    params: { id: item.id.toString() }, 
                  })
                }
            style={{ 
              backgroundColor: '#f6f7fcff',
              padding: 16,
              borderRadius: 12,
              marginBottom: 20,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 3 },
              shadowOpacity: 0.2,
              shadowRadius: 4,
              borderWidth: 1,
              borderColor: '#d4d4d4ff',
              
            }}
          />
        )}
      />
    </View>
  );
}