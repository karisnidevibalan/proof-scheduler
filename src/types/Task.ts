export type Task = {
  id: string;
  title: string;
  deadline: string;
  status: "pending" | "progress" | "completed";
};
