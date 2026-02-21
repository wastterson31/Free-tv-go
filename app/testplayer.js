import { Video } from "expo-av";
import { StyleSheet, View } from "react-native";

export default function TestPlayer() {
  const url = "https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8";

  return (
    <View style={styles.container}>
      <Video
        source={{ uri: url }}
        useNativeControls
        resizeMode="contain"
        shouldPlay
        style={{ flex: 1 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
});
