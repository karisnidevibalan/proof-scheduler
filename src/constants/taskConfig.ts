export type TaskStatus = "progress" | "completed" | "pending";

export const statusColors: Record<TaskStatus, string> = {
  progress: "#facc15",   // yellow
  completed: "#22c55e", // green
  pending: "#ef4444",   // red
};

export const statusIcons: Record<TaskStatus, any> = {
  progress: require("../assets/icons/progress.png"),
  completed: require("../assets/icons/completed.png"),
  pending: require("../assets/icons/pending.png"),
};
