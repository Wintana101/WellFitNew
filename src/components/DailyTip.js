import { StyleSheet, Text, View } from "react-native";

const tips = [
  "Small progress is still progress 💚",
  "Drink water before and after workouts 💧",
  "Consistency beats motivation every time 🔥",
  "Your body loves movement — keep going 🚶‍♀️",
  "Rest is part of training 💤",
];

export default function DailyTip() {
  const tip = tips[Math.floor(Math.random() * tips.length)];

  return (
    <View style={styles.card}>
      <Text style={styles.title}>💡 Daily Motivation</Text>
      <Text style={styles.text}>{tip}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#2f6b4f",
    padding: 16,
    borderRadius: 12,
    marginVertical: 16,
  },
  title: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  text: {
    color: "#fff",
    fontSize: 14,
  },
});
