import React from "react";
import { StyleSheet, Text, View, FlatList } from "react-native";
import TaskCard from "../components/TaskCard";

type Task = {
  id: string;
  title: string;
  status: "progress" | "completed" | "pending";
  deadline: string;
};

const tasks: Task[] = [
  { id: "1", title: "Design Homepage UI", status: "progress", deadline: "2025-08-25" },
  { id: "2", title: "API Integration", status: "completed", deadline: "2025-08-20" },
  { id: "3", title: "Write Documentation", status: "pending", deadline: "2025-08-28" },
];

const HomeScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Proof Scheduler</Text>
      <Text style={styles.subheading}>Track your tasks effectively</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onPress={() => console.log("Pressed:", item.title)}
          />
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    padding: 16,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#111827",
  },
  subheading: {
    fontSize: 16,
    marginBottom: 16,
    color: "#6b7280",
  },
});

export default HomeScreen;
