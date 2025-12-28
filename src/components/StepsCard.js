import { Pressable, StyleSheet, Text, View } from "react-native";

export default function StepsCard({ steps, goal, onAddSteps }) {
  const progressPercent = Math.min((steps / goal) * 100, 100);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Steps 🚶‍♂️</Text>
      <Text style={styles.count}>
        {steps.toLocaleString()} / {goal.toLocaleString()} steps
      </Text>

      <View style={styles.progressBar}>
        <View style={[styles.progress, { width: `${progressPercent}%` }]} />
      </View>

      <Pressable style={styles.button} onPress={onAddSteps}>
        <Text style={styles.buttonText}>+ Add steps</Text>
      </Pressable>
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
    fontSize: 18,
    fontWeight: "bold",
  },
  count: {
    color: "#fff",
    marginTop: 6,
    marginBottom: 10,
  },
  progressBar: {
    height: 8,
    backgroundColor: "#444",
    borderRadius: 4,
    overflow: "hidden",
  },
  progress: {
    height: 8,
    backgroundColor: "#3E9E66",
  },
  button: {
    marginTop: 10,
    backgroundColor: "#0B2A18",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
