import { useRouter } from "expo-router";
import { Button, ImageBackground, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../assets/images/splash.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Button
  title="Probar Video HLS"
  color="#ff4500"
  onPress={() => router.push("/testplayer")}
/>

        <Text style={styles.title}>📺 FreeTV Go</Text>
        <Text style={styles.subtitle}>Tu TV en vivo, gratis y con publicidad</Text>
        <Button
          title="Ver Canales"
          color="#ff4500"
          onPress={() => router.push("/channels")}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.4)" },
  title: { fontSize: 32, fontWeight: "bold", color: "#fff", marginBottom: 10 },
  subtitle: { fontSize: 18, color: "#fff", marginBottom: 20 },
});
