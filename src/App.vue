<template>
  <div class="app">
    <header>
      <center>
        <h1>Планировщик задач</h1>
      </center>
    </header>

    <main>
      <div v-if="currentView === 'list'" class="main-content">
        <div class="header-actions">
          <Button
            text="+ Создать заметку"
            type="primary"
            @click="createNewTask"
          />
          <Button
            text="Очистить все"
            type="danger"
            @click="confirmClearAllTasks"
          />
        </div>
        <TasksList
          :tasks="tasksStore.getAllTasks"
          @edit="editTask"
          @delete="confirmDeleteTask"
        />
      </div>

      <div v-if="currentView === 'form'" class="form-content">
        <TaskForm
          :task="editingTask"
          @save="saveTask"
          @delete="confirmDeleteTask"
          @back="goBackToList"
        />
      </div>
    </main>

    <footer>
      <center>
        <div class="footer-content">
          <div class="stats">
            Всего задач: {{ tasksStore.getTasksCount }} | Завершено:
            {{ tasksStore.getCompletedTasksCount }}
          </div>
        </div>
      </center>
    </footer>

    <Modal
      :is-open="showModal"
      :title="modalTitle"
      :message="modalMessage"
      @confirm="handleModalConfirm"
      @close="closeModal"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import Button from "./ui/Button.vue";
import TasksList from "./ui/TasksList.vue";
import TaskForm from "./ui/TaskForm.vue";
import Modal from "./ui/Modal.vue";
import { useTasksStore } from "./stores/tasks";
import type { ITask } from "./models/interfaces";

const tasksStore = useTasksStore();

const currentView = ref<"list" | "form">("list");
const editingTask = ref<ITask | null>(null);

const showModal = ref(false);
const modalTitle = ref("");
const modalMessage = ref("");
const modalAction = ref<(() => void) | null>(null);

onMounted(() => {
  tasksStore.initializeStore();
});

const goBackToList = () => {
  currentView.value = "list";
  editingTask.value = null;
};

const createNewTask = () => {
  editingTask.value = null;
  currentView.value = "form";
};

const editTask = (task: ITask) => {
  editingTask.value = task;
  currentView.value = "form";
};

const saveTask = (taskData: ITask) => {
  if (editingTask.value) {
    tasksStore.updateTask(editingTask.value.id, taskData);
  } else {
    tasksStore.addTask({
      title: taskData.title,
      completed: taskData.completed,
      subTasks: taskData.subTasks,
    });
  }
  goBackToList();
};

const confirmDeleteTask = (task: ITask) => {
  modalTitle.value = "Удаление заметки";
  modalMessage.value = `Вы уверены, что хотите удалить заметку "${task.title}"?`;
  modalAction.value = () => {
    tasksStore.deleteTask(task.id);
    if (currentView.value === "form" && editingTask.value?.id === task.id) {
      goBackToList();
    }
  };
  showModal.value = true;
};

const confirmClearAllTasks = () => {
  modalTitle.value = "Очистка всех задач";
  modalMessage.value =
    "Вы уверены, что хотите удалить все заметки? Это действие нельзя отменить.";
  modalAction.value = () => {
    tasksStore.clearAllTasks();
  };
  showModal.value = true;
};

const handleModalConfirm = () => {
  if (modalAction.value) {
    modalAction.value();
  }
  closeModal();
};

const closeModal = () => {
  showModal.value = false;
  modalTitle.value = "";
  modalMessage.value = "";
  modalAction.value = null;
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Arial", sans-serif;
}

.app {
  min-height: 100vh;
  max-height: 100vh;
  display: flex;
  flex-direction: column;
}

header,
main,
footer {
  width: 100%;
  margin: 0;
}

header {
  color: white;
  height: 70px;
  line-height: 70px;
  background: linear-gradient(145deg, #0d47a1, #1565c0);
  flex-shrink: 0;
}

main {
  height: calc(100% - 140px);
  flex: 1;
  background-color: #dfdfdf;
  overflow-y: auto;
}

.header-actions {
  height: 80px;
  padding: 20px;
  background: white;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  gap: 15px;
}

.form-content {
  min-height: 100%;
  padding: 20px;
  background: #f5f5f5;
}

footer {
  min-height: 70px;
  padding: 10px 0;
  background: linear-gradient(145deg, #0d47a1, #1565c0);
  color: white;
  flex-shrink: 0;
}

.footer-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.stats {
  font-size: 20px;
  font-weight: 500;
}

.buttons {
  display: flex;
  gap: 10px;
}
</style>
