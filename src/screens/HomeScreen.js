import { useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import DailyTip from "../components/DailyTip";
import StatCard from "../components/StatCard";
import StepsCard from "../components/StepsCard";
import WorkoutCard from "../components/WorkoutCard";
import workouts from "../data/workouts.json";

import { auth, logout } from "../firebase/auth";

export default function HomeScreen() {
  const navigation = useNavigation();
  const [username, setUsername] = useState("User");
  const [loading, setLoading] = useState(true);

  // Steps state
  const [steps, setSteps] = useState(5400);
  const dailyGoal = 8000;

  useEffect(() => {
    try {
      const user = auth.currentUser;

      if (!user) {
        navigation.replace("Login");
        return;
      }

      setUsername(user.displayName || "User");
    } catch (err) {
      console.log("HomeScreen error:", err);
      navigation.replace("Login");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleAddSteps = () => {
    setSteps((prev) => Math.min(prev + 500, dailyGoal));
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigation.replace("Welcome");
    } catch (err) {
      console.log("Logout error:", err);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <Text style={styles.header}>
        Welcome, <Text style={styles.username}>{username}</Text> 👋
      </Text>

      {/* Steps Card */}
      <StepsCard steps={steps} goal={dailyGoal} onAddSteps={handleAddSteps} />

      {/* Other Stats */}
      <StatCard title="Water" value={6} unit="cups" />
      <StatCard title="Calories" value={320} unit="kcal" />

      {/* Daily Motivation */}
      <DailyTip />

      {/* Workouts */}
      <Text style={styles.section}>Today's Workouts</Text>
      {workouts.map((item) => (
        <WorkoutCard key={item.id} name={item.name} duration={item.duration} />
      ))}

      {/* Logout */}
      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#488A4C",
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 16,
  },
  username: {
    color: "#DFF5E1",
  },
  section: {
    marginTop: 24,
    marginBottom: 10,
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  logoutButton: {
    marginTop: 30,
    marginBottom: 40,
    backgroundColor: "#1A3F3B",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#488A4C",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "#fff",
    fontSize: 18,
  },
});
