<template>
  <div class="task-card" :class="{ 'task-completed': isTaskCompleted }">
    <div class="task-header">
      <h3 class="task-title">{{ task.title }}</h3>
      <div class="task-actions">
        <button
          class="action-btn edit-btn"
          @click="editTask"
          title="Редактировать"
        >
          <img class="icon" src="/src/assets/edit.svg" alt="Редактировать" />
        </button>
        <button
          class="action-btn delete-btn"
          @click="deleteTask"
          title="Удалить"
        >
          <img class="icon" src="/src/assets/delete.svg" alt="Удалить" />
        </button>
      </div>
    </div>

    <div class="subtasks-preview">
      <div
        v-for="subTask in limitedSubTasks"
        :key="subTask.id"
        class="subtask-preview"
        :class="{ completed: subTask.completed }"
      >
        <span class="subtask-bullet">•</span>
        <span class="subtask-text">{{ subTask.title }}</span>
      </div>
      <div v-if="hasMoreSubTasks" class="more-indicator">
        ... и еще {{ task.subTasks.length - previewLimit }} пунктов
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import type { ITask, ISubTask } from "../models/interfaces";

export default {
  props: {
    task: {
      type: Object as () => ITask,
      required: true,
    },
  },
  emits: ["edit", "delete"],
  data() {
    return {
      previewLimit: 3,
    };
  },
  computed: {
    limitedSubTasks(): ISubTask[] {
      return this.task.subTasks.slice(0, this.previewLimit);
    },
    hasMoreSubTasks(): boolean {
      return this.task.subTasks.length > this.previewLimit;
    },
    isTaskCompleted(): boolean {
      return (
        this.task.subTasks.length > 0 &&
        this.task.subTasks.every((subTask) => subTask.completed)
      );
    },
  },
  methods: {
    editTask() {
      this.$emit("edit", this.task);
    },
    deleteTask() {
      this.$emit("delete", this.task);
    },
  },
};
</script>

<style scoped>
.task-card {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border-left: 4px solid #2196f3;
  overflow: hidden;
}

.task-card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.task-completed {
  background: #f5f5f5 !important;
  opacity: 0.7;
  border-left-color: #4caf50;
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 15px;
}

.task-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #333;
  flex: 1;
  margin-right: 15px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.task-completed .task-title {
  color: #999 !important;
  text-decoration: line-through;
}

.task-actions {
  display: flex;
  gap: 8px;
  opacity: 0;
  transition: opacity 0.2s;
}

.task-card:hover .task-actions {
  opacity: 1;
}

.action-btn {
  background: none;
  border: none;
  padding: 8px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
}

.icon {
  width: 18px;
  height: 18px;
  display: block;
}

.edit-btn:hover {
  background: #e3f2fd;
}

.delete-btn:hover {
  background: #ffebee;
}

.subtasks-preview {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 160px;
  overflow-y: auto;
}

.subtask-preview {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
}

.subtask-preview.completed {
  opacity: 0.6;
}

.subtask-bullet {
  color: #2196f3;
  font-size: 16px;
  font-weight: bold;
  flex-shrink: 0;
}

.task-completed .subtask-bullet {
  color: #4caf50 !important;
}

.subtask-text {
  font-size: 14px;
  color: #666;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.task-completed .subtask-text {
  color: #bbb !important;
}

.more-indicator {
  font-size: 12px;
  color: #999;
  font-style: italic;
  margin-top: 4px;
  padding-left: 24px;
}
</style>
