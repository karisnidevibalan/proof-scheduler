import React, { memo, useMemo } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Platform,
  ViewStyle,
} from "react-native";
import LottieView from "lottie-react-native";
import { Ionicons } from "@expo/vector-icons";
import { Task } from "../types/Task";

type TaskCardProps = {
  task: Task;
  onPress: () => void;
};

const getAnimation = (status: Task["status"]) => {
  switch (status) {
    case "progress":
      return require("../../assets/animations/progress.json");
    case "completed":
      return require("../../assets/animations/completed.json");
    case "pending":
    default:
      return require("../../assets/animations/pending.json");
  }
};

const STATUS_STYLES: Record<
  Task["status"],
  { bg: string; text: string; icon: keyof typeof Ionicons.glyphMap }
> = {
  pending: {
    bg: "#FEF3C7", // amber-100
    text: "#D97706", // amber-600
    icon: "time-outline",
  },
  progress: {
    bg: "#DBEAFE", // blue-100
    text: "#1D4ED8", // blue-700
    icon: "rocket-outline",
  },
  completed: {
    bg: "#DCFCE7", // green-100
    text: "#166534", // green-800
    icon: "checkmark-done-outline",
  },
};

const TaskCard: React.FC<TaskCardProps> = ({ task, onPress }) => {
  const size = task.status === "progress" ? 96 : 72; // bigger ONLY for progress
  const animSource = useMemo(() => getAnimation(task.status), [task.status]);
  const statusStyle = STATUS_STYLES[task.status];

  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: "rgba(0,0,0,0.08)" }}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${task.title}, ${task.status}, deadline ${task.deadline}`}
    >
      {/* Animation */}
      <View style={[styles.animWrap, { width: size, height: size }]}>
        <LottieView
          source={animSource}
          autoPlay
          loop
          style={{ width: "100%", height: "100%" }}
          resizeMode="contain"
        />
      </View>

      {/* Info */}
      <View style={styles.info}>
        {/* Top row: title + status chip */}
        <View style={styles.topRow}>
          <Text
            style={[
              styles.title,
              task.status === "completed" && styles.completedText,
            ]}
            numberOfLines={1}
          >
            {task.title}
          </Text>

          <View
            style={[
              styles.chip,
              {
                backgroundColor: statusStyle.bg,
              } as ViewStyle,
            ]}
          >
            <Ionicons
              name={statusStyle.icon}
              size={14}
              color={statusStyle.text}
              style={{ marginRight: 4 }}
            />
            <Text style={[styles.chipText, { color: statusStyle.text }]}>
              {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
            </Text>
          </View>
        </View>

        {/* Deadline */}
        <View style={styles.deadlineRow}>
          <Ionicons name="calendar-outline" size={16} color="#6b7280" />
          <Text style={styles.deadlineText} numberOfLines={1}>
            {task.deadline}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,

    // Shadow (iOS)
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 12,

    // Elevation (Android)
    elevation: 3,
  },
  cardPressed: {
    transform: [{ scale: 0.99 }],
    opacity: Platform.OS === "ios" ? 0.95 : 1,
  },
  animWrap: {
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  info: {
    flex: 1,
    minHeight: 72,
    justifyContent: "center",
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    paddingRight: 8,
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#9ca3af",
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  chipText: {
    fontSize: 12,
    fontWeight: "600",
  },
  deadlineRow: {
    marginTop: 6,
    flexDirection: "row",
    alignItems: "center",
  },
  deadlineText: {
    marginLeft: 6,
    fontSize: 13,
    color: "#6b7280",
    flexShrink: 1,
  },
});

export default memo(TaskCard);
