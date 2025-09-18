<template>
  <div class="tasks-list">
    <TaskCard
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      @edit="$emit('edit', $event)"
      @delete="$emit('delete', $event)"
    />
  </div>
</template>

<script lang="ts">
import TaskCard from "./TaskCard.vue";
import type { ITask } from "../models/interfaces";

export default {
  components: {
    TaskCard,
  },
  props: {
    tasks: {
      type: Array as () => ITask[],
      required: true,
    },
  },
  emits: ["edit", "delete"],
};
</script>

<style scoped>
.tasks-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
  overflow-y: auto;
  overflow-x: hidden;
  scroll-behavior: smooth;
}

.tasks-list::-webkit-scrollbar {
  width: 8px;
}

.tasks-list::-webkit-scrollbar-track {
  background: transparent;
}

.tasks-list::-webkit-scrollbar-thumb {
  background-color: rgba(0, 0, 0, 0.15);
  border-radius: 8px;
}

.tasks-list::-webkit-scrollbar-thumb:hover {
  background-color: rgba(0, 0, 0, 0.25);
}
</style>
