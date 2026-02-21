import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { parseM3U } from "../src/utils/m3uParser";

export default function ChannelListScreen() {
  const router = useRouter();
  const [channels, setChannels] = useState([]);

  useEffect(() => {
    fetch("https://iptv-org.github.io/iptv/index.m3u")
      .then(res => res.text())
      .then(data => setChannels(parseM3U(data)))
      .catch(err => console.log("Error al cargar M3U:", err));
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "#0a1a2a" }}>
      <FlatList
        data={channels}
        keyExtractor={(item, i) => i.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => router.push(`/player?url=${encodeURIComponent(item.url)}`)}
          >
            <Text style={styles.text}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  item: { padding: 15, borderBottomWidth: 1, borderBottomColor: "#333" },
  text: { color: "#fff", fontSize: 16 },
});
