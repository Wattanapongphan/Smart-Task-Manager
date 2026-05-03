import { defineStore } from "pinia";
import api from "../services/api";

export const useTaskStore = defineStore("task", {
  state: () => ({
    tasks: [] as any[],
  }),

  actions: {
    async fetchTasks() {
      const res = await api.get("/tasks");
      this.tasks = res.data;
    },

    async createTask(title: string) {
      const res = await api.post("/tasks", { title });
      this.tasks.push(res.data);
    },

    // 🔥 UPDATE
    async updateTask(id: string, data: any) {
      const res = await api.put(`/tasks/${id}`, data);

      const index = this.tasks.findIndex((t) => t._id === id);
      if (index !== -1) {
        this.tasks[index] = res.data;
      }
    },

    // 🔥 DELETE
    async deleteTask(id: string) {
      await api.delete(`/tasks/${id}`);
      this.tasks = this.tasks.filter((t) => t._id !== id);
    },
  },
});
