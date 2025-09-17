import React, { useState } from "react";
import {
    FlatList,
    Image,
    ImageSourcePropType,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

// Definimos el tipo de producto
type Producto = {
  id: string;
  titulo: string;
  precio: number;
  descripcion: string;
  imagen: ImageSourcePropType; // sirve para require(...) y {uri: "..."}
};

const productosData: Producto[] = [
  {
    id: "1",
    titulo: "Camiseta",
    precio: 25,
    descripcion: "Camiseta 100% algodón, cómoda y fresca.",
    imagen: require("../assets/images/remera.png"), // imagen local
  },
  {
    id: "2",
    titulo: "Zapatillas",
    precio: 80,
    descripcion: "Zapatillas deportivas de última generación.",
    imagen: { uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXvpDJxiiFnJwrBqnGph5A2mYePQoHfR6alg&s" }, // imagen remota
  },
];

export default function Galeria() {
  const [busqueda, setBusqueda] = useState<string>("");
  const [productos] = useState<Producto[]>(productosData);
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [resizeMode, setResizeMode] = useState<"cover" | "contain" | "stretch">("cover");
  const [favoritos, setFavoritos] = useState<string[]>([]);

  const filtrarProductos = productos.filter((item) =>
    item.titulo.toLowerCase().includes(busqueda.toLowerCase())
  );

  const toggleFavorito = (id: string) => {
    if (favoritos.includes(id)) {
      setFavoritos(favoritos.filter((fav) => fav !== id));
    } else {
      setFavoritos([...favoritos, id]);
    }
  };

  const renderItem = ({ item }: { item: Producto }) => {
    const esFavorito = favoritos.includes(item.id);
    return (
      <Pressable
        onPress={() => {
          setProductoSeleccionado(item);
          setModalVisible(true);
        }}
        onLongPress={() => toggleFavorito(item.id)}
        style={[styles.item, esFavorito && styles.favorito]}
      >
        <Image source={item.imagen} style={styles.imagen} />
        <View style={{ flex: 1 }}>
          <Text style={styles.titulo}>{item.titulo}</Text>
          <Text style={styles.precio}>${item.precio}</Text>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Buscar producto..."
        value={busqueda}
        onChangeText={setBusqueda}
      />

      <FlatList
        data={filtrarProductos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

      {productoSeleccionado && (
        <Modal visible={modalVisible} animationType="slide" transparent={true}>
          <View style={styles.modalFondo}>
            <View style={styles.modalContenido}>
              <Image
                source={productoSeleccionado.imagen}
                style={styles.modalImagen}
                resizeMode={resizeMode}
              />
              <Text style={styles.modalTitulo}>{productoSeleccionado.titulo}</Text>
              <Text>{productoSeleccionado.descripcion}</Text>

              <View style={styles.botonesResize}>
                <Pressable onPress={() => setResizeMode("cover")}>
                  <Text style={styles.boton}>Cover</Text>
                </Pressable>
                <Pressable onPress={() => setResizeMode("contain")}>
                  <Text style={styles.boton}>Contain</Text>
                </Pressable>
                <Pressable onPress={() => setResizeMode("stretch")}>
                  <Text style={styles.boton}>Stretch</Text>
                </Pressable>
              </View>

              <Pressable
                onPress={() => setModalVisible(false)}
                style={styles.cerrar}
              >
                <Text style={{ color: "white" }}>Cerrar</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#f5f5f5" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 8,
    marginBottom: 10,
    backgroundColor: "white",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 10,
    marginBottom: 8,
    borderRadius: 8,
  },
  favorito: {
    borderColor: "gold",
    borderWidth: 2,
  },
  imagen: { width: 60, height: 60, borderRadius: 8, marginRight: 10 },
  titulo: { fontSize: 16, fontWeight: "bold" },
  precio: { fontSize: 14, color: "gray" },
  modalFondo: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContenido: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
  },
  modalImagen: { width: 200, height: 200, marginBottom: 10 },
  modalTitulo: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  botonesResize: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginVertical: 10,
  },
  boton: {
    padding: 8,
    backgroundColor: "#eee",
    borderRadius: 6,
    marginHorizontal: 5,
  },
  cerrar: {
    backgroundColor: "red",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },
});
