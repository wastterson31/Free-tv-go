import { Video } from "expo-av";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Dimensions, StyleSheet, Text, View } from "react-native";

export default function PlayerScreen() {
  const params = useLocalSearchParams();
  const url = params.url;

  const [loading, setLoading] = useState(true);

  if (!url) {
    return (
      <View style={styles.container}>
        <Text style={{ color: "#fff" }}>URL de video no disponible</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {loading && (
        <ActivityIndicator size="large" color="#ff4500" style={styles.loader} />
      )}
      <Video
        source={{ uri: url }}
        useNativeControls
        resizeMode="contain"
        shouldPlay
        style={styles.video}
        onLoad={() => setLoading(false)}
        onError={(e) => console.log("Error al cargar video:", e)}
      />
    </View>
  );
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", justifyContent: "center", alignItems: "center" },
  video: { width: width, height: width * 0.5625 }, // 16:9
  loader: { position: "absolute" },
});
