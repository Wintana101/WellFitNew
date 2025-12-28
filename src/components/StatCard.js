import { StyleSheet, Text, View } from "react-native";

export default function StatCard({ title, value, unit }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>
        {value} {unit}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1A3F3B",
    padding: 16,
    borderRadius: 12,
    marginBottom: 14,
  },
  title: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
  },
  value: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },
});
