import { defineStore } from "pinia";
import type { ITask } from "../models/interfaces";

export const useTasksStore = defineStore("tasks", {
  state: () => ({
    tasks: [] as ITask[],
  }),

  getters: {
    getAllTasks: (state) => state.tasks,
    getTaskById: (state) => (id: number) =>
      state.tasks.find((task) => task.id === id),
    getTasksCount: (state) => state.tasks.length,
    getCompletedTasksCount: (state) =>
      state.tasks.filter(
        (task) =>
          task.subTasks.length > 0 &&
          task.subTasks.every((subTask) => subTask.completed)
      ).length,
  },

  actions: {
    initializeStore() {
      const savedTasks = localStorage.getItem("tasks");
      if (savedTasks) {
        try {
          this.tasks = JSON.parse(savedTasks);
        } catch (error) {
          console.error("Ошибка при загрузке задач из localStorage:", error);
          this.tasks = [];
        }
      }
    },

    saveToLocalStorage() {
      try {
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
      } catch (error) {
        console.error("Ошибка при сохранении задач в localStorage:", error);
      }
    },

    addTask(task: Omit<ITask, "id">) {
      const newTask: ITask = {
        ...task,
        id: this.getNextId(),
      };
      this.tasks.push(newTask);
      this.saveToLocalStorage();
      return newTask;
    },

    updateTask(id: number, updates: Partial<ITask>) {
      const taskIndex = this.tasks.findIndex((task) => task.id === id);
      if (taskIndex !== -1) {
        this.tasks[taskIndex] = { ...this.tasks[taskIndex], ...updates };
        this.saveToLocalStorage();
        return this.tasks[taskIndex];
      }
      return null;
    },

    deleteTask(id: number) {
      const taskIndex = this.tasks.findIndex((task) => task.id === id);
      if (taskIndex !== -1) {
        this.tasks.splice(taskIndex, 1);
        this.saveToLocalStorage();
        return true;
      }
      return false;
    },

    updateSubTask(
      taskId: number,
      subTaskId: number,
      updates: Partial<{ title: string; completed: boolean }>
    ) {
      const task = this.tasks.find((task) => task.id === taskId);
      if (task) {
        const subTaskIndex = task.subTasks.findIndex(
          (subTask) => subTask.id === subTaskId
        );
        if (subTaskIndex !== -1) {
          task.subTasks[subTaskIndex] = {
            ...task.subTasks[subTaskIndex],
            ...updates,
          };
          this.saveToLocalStorage();
          return task.subTasks[subTaskIndex];
        }
      }
      return null;
    },

    addSubTask(
      taskId: number,
      subTask: Omit<{ id: number; title: string; completed: boolean }, "id">
    ) {
      const task = this.tasks.find((task) => task.id === taskId);
      if (task) {
        const newSubTask = {
          ...subTask,
          id: this.getNextSubTaskId(taskId),
        };
        task.subTasks.push(newSubTask);
        this.saveToLocalStorage();
        return newSubTask;
      }
      return null;
    },

    deleteSubTask(taskId: number, subTaskId: number) {
      const task = this.tasks.find((task) => task.id === taskId);
      if (task) {
        const subTaskIndex = task.subTasks.findIndex(
          (subTask) => subTask.id === subTaskId
        );
        if (subTaskIndex !== -1) {
          task.subTasks.splice(subTaskIndex, 1);
          this.saveToLocalStorage();
          return true;
        }
      }
      return false;
    },

    getNextId(): number {
      const maxId = this.tasks.reduce((max, task) => Math.max(max, task.id), 0);
      return maxId + 1;
    },

    getNextSubTaskId(taskId: number): number {
      const task = this.tasks.find((task) => task.id === taskId);
      if (task && task.subTasks.length > 0) {
        const maxId = task.subTasks.reduce(
          (max, subTask) => Math.max(max, subTask.id),
          0
        );
        return maxId + 1;
      }
      return 1;
    },

    clearAllTasks() {
      this.tasks = [];
      this.saveToLocalStorage();
    },
  },
});
