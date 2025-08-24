import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import LottieView from "lottie-react-native";

type Task = {
  id: string;
  title: string;
  status: "progress" | "completed" | "pending";
  deadline: string;
};

type TaskCardProps = {
  task: Task;
  onPress: () => void;
};

const TaskCard: React.FC<TaskCardProps> = ({ task, onPress }) => {
  const getStatusAnimation = () => {
    switch (task.status) {
      case "progress":
        return require("../../assets/animations/progress.json");
      case "completed":
        return require("../../assets/animations/completed.json");
      case "pending":
        return require("../../assets/animations/pending.json");
      default:
        return null;
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.row}>
        <Text style={styles.title}>{task.title}</Text>
        <LottieView
          source={getStatusAnimation()}
          autoPlay
          loop
          style={styles.animation}
        />
      </View>
      <Text style={styles.deadline}>Deadline: {task.deadline}</Text>
      <Text style={styles.status}>
        {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  deadline: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 6,
  },
  status: {
    fontSize: 14,
    marginTop: 4,
    fontWeight: "500",
    color: "#374151",
  },
  animation: {
    width: 40,
    height: 40,
  },
});

export default TaskCard;
