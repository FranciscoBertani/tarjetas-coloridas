import { StyleSheet, View } from "react-native";
import GaleriaComponent from "../../components/Galeria";

export default function GaleriaScreen() {
  return (
    <View style={styles.contenedorDeTarjetas}>
      <GaleriaComponent />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedorDeTarjetas: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
});
