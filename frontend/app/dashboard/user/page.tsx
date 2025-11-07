"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import api from "@/utils/axiosInstance";
import Navbar from "@/components/Navbar";
import { FaTrash, FaPlus } from "react-icons/fa";

interface Task {
  _id: string;
  title: string;
  completed: boolean;
}

export default function UserDashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const router = useRouter();

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (error) {
      console.error("Failed to fetch tasks", error);
    }
  };

  const addTask = async () => {
    if (!title.trim()) return;
    try {
      await api.post("/tasks", { title });
      setTitle("");
      fetchTasks();
    } catch (error) {
      console.error("Failed to add task", error);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.error("Failed to delete task", error);
    }
  };

  const toggleTaskCompletion = async (id: string, completed: boolean) => {
    try {
      await api.patch(`/tasks/${id}`, { completed: !completed });
      fetchTasks();
    } catch (error) {
      console.error("Failed to update task", error);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/auth/login");
    } else {
      fetchTasks();
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="p-4 sm:p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border shadow-md rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">Add a New Task</h2>
            <div className="flex gap-4">
              <input
                className="flex-1 bg-input border border-border text-foreground p-3 rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent transition placeholder:text-muted-foreground"
                value={title}
                placeholder="Add a new task..."
                onChange={(e) => setTitle(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addTask()}
              />
              <button
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition shadow-md flex items-center gap-2"
                onClick={addTask}
              >
                <FaPlus />
                Add
              </button>
            </div>
          </div>

          <div className="bg-card border border-border shadow-md rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">Your Tasks</h2>
            {tasks.length > 0 ? (
              <ul className="space-y-3">
                {tasks.map((t) => (
                  <li
                    key={t._id}
                    className={`flex justify-between items-center p-4 rounded-lg border transition ${
                      t.completed ? "bg-secondary border-border" : "bg-input border-border hover:bg-secondary"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <input
                        type="checkbox"
                        checked={t.completed}
                        onChange={() => toggleTaskCompletion(t._id, t.completed)}
                        className="h-5 w-5 rounded bg-input border-border text-primary focus:ring-ring"
                      />
                      <span
                        className={`text-lg ${t.completed ? "line-through text-muted-foreground" : "text-foreground"}`}
                      >
                        {t.title}
                      </span>
                    </div>
                    <button
                      className="text-destructive hover:text-destructive/90 font-semibold transition"
                      onClick={() => deleteTask(t._id)}
                    >
                      <FaTrash />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground text-center py-8">No tasks yet. Add one to get started!</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
