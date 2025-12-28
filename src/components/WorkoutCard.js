import { StyleSheet, Text, View } from "react-native";

export default function WorkoutCard({ name, duration }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.duration}>{duration}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1A3F3B",
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },
  name: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  duration: {
    color: "#ccc",
    marginTop: 4,
  },
});
