<template>
  <div class="task-form">
    <div class="form-header">
      <h2>{{ isEditing ? "Редактирование заметки" : "Создание заметки" }}</h2>
      <button class="back-btn" @click="goBack">← Назад</button>
    </div>

    <form @submit.prevent="saveTask" class="form">
      <div class="form-group">
        <label for="task-title">Заголовок заметки</label>
        <input
          id="task-title"
          v-model="formData.title"
          type="text"
          class="form-input"
          placeholder="Введите заголовок заметки"
          required
        />
      </div>

      <div class="subtasks-section">
        <div class="subtasks-header">
          <h3>Пункты Todo</h3>
          <Button
            text="+ Добавить пункт"
            type="primary"
            size="small"
            @click="addSubTask"
          />
        </div>

        <div class="subtasks-list">
          <div
            v-for="(subTask, index) in formData.subTasks"
            :key="subTask.id"
            class="subtask-item"
          >
            <div class="subtask-content">
              <Checkbox
                :text="''"
                :checked="subTask.completed"
                @update:checked="(checked: boolean) => updateSubTaskCompleted(index, checked)"
                size="small"
              />
              <input
                v-model="subTask.title"
                type="text"
                class="subtask-input"
                placeholder="Введите текст пункта"
                :class="{ completed: subTask.completed }"
              />
            </div>
            <button
              type="button"
              class="remove-btn"
              @click="removeSubTask(index)"
              title="Удалить пункт"
            >
              ×
            </button>
          </div>
        </div>
      </div>

      <div class="form-actions">
        <Button text="Отмена" type="secondary" @click="goBack" />
        <Button
          v-if="isEditing"
          text="Отменить изменения"
          type="secondary"
          @click="resetForm"
        />
        <button type="submit" class="btn btn-primary">
          {{ isEditing ? "Сохранить изменения" : "Создать заметку" }}
        </button>
        <Button
          v-if="isEditing"
          text="Удалить заметку"
          type="danger"
          @click="deleteTask"
        />
      </div>
    </form>
  </div>
</template>

<script lang="ts">
import Button from "./Button.vue";
import Checkbox from "./Checkbox.vue";
import type { ITask, ISubTask } from "../models/interfaces";

export default {
  components: {
    Button,
    Checkbox,
  },
  props: {
    task: {
      type: Object as () => ITask | null,
      default: null,
    },
  },
  emits: ["save", "delete", "back"],
  data() {
    return {
      formData: {
        title: "",
        subTasks: [] as ISubTask[],
      },
      originalData: {
        title: "",
        subTasks: [] as ISubTask[],
      },
    };
  },
  computed: {
    isEditing(): boolean {
      return this.task !== null;
    },
  },
  watch: {
    task: {
      handler(newTask) {
        if (newTask) {
          this.initializeForm(newTask);
        } else {
          this.resetForm();
        }
      },
      immediate: true,
    },
  },
  methods: {
    initializeForm(task: ITask) {
      this.formData = {
        title: task.title,
        subTasks: task.subTasks.map((subTask) => ({ ...subTask })),
      };
      this.originalData = {
        title: task.title,
        subTasks: task.subTasks.map((subTask) => ({ ...subTask })),
      };
    },

    resetForm() {
      if (this.isEditing && this.task) {
        this.initializeForm(this.task);
      } else {
        this.formData = {
          title: "",
          subTasks: [],
        };
        this.originalData = {
          title: "",
          subTasks: [],
        };
      }
    },

    addSubTask() {
      const newSubTask: ISubTask = {
        id: this.getNextSubTaskId(),
        title: "",
        completed: false,
      };
      this.formData.subTasks.push(newSubTask);
    },

    removeSubTask(index: number) {
      this.formData.subTasks.splice(index, 1);
    },

    updateSubTaskCompleted(index: number, completed: boolean) {
      this.formData.subTasks[index].completed = completed;
    },

    getNextSubTaskId(): number {
      const maxId = this.formData.subTasks.reduce(
        (max, subTask) => Math.max(max, subTask.id),
        0
      );
      return maxId + 1;
    },

    saveTask() {
      if (!this.formData.title.trim()) {
        alert("Введите заголовок заметки");
        return;
      }

      const taskData: ITask = {
        id: this.isEditing ? this.task!.id : 0,
        title: this.formData.title.trim(),
        completed: false,
        subTasks: this.formData.subTasks.filter((subTask) =>
          subTask.title.trim()
        ),
      };

      this.$emit("save", taskData);
    },

    deleteTask() {
      this.$emit("delete", this.task!.id);
    },

    goBack() {
      this.$emit("back");
    },
  },
};
</script>

<style scoped>
.task-form {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.form-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid #e0e0e0;
}

.form-header h2 {
  margin: 0;
  color: #333;
  font-size: 24px;
}

.back-btn {
  background: #f5f5f5;
  border: none;
  padding: 10px 15px;
  border-radius: 4px;
  cursor: pointer;
  color: #666;
  font-size: 14px;
  transition: background-color 0.2s;
}

.back-btn:hover {
  background: #e0e0e0;
}

.form-group {
  margin-bottom: 25px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #333;
}

.form-input {
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 4px;
  font-size: 16px;
  transition: border-color 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: #2196f3;
}

.subtasks-section {
  margin-bottom: 30px;
}

.subtasks-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.subtasks-header h3 {
  margin: 0;
  color: #333;
  font-size: 18px;
}

.subtasks-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 320px;
}

.subtask-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  background: #fafafa;
}

.subtask-content {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
}

.subtask-checkbox {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.subtask-label {
  flex: 1;
  margin: 0;
}

.subtask-input {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  background: white;
  transition: all 0.2s;
  overflow: hidden;
  text-overflow: ellipsis;
}

.subtask-input:focus {
  outline: none;
  border-color: #2196f3;
}

.subtask-input.completed {
  text-decoration: line-through;
  color: #999;
  background: #f5f5f5;
}

.remove-btn {
  background: #f44336;
  color: white;
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s;
}

.remove-btn:hover {
  background: #d32f2f;
}

.form-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  padding-top: 20px;
  border-top: 1px solid #e0e0e0;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
  background: #2196f3;
  color: white;
}

.btn:hover {
  background: #1976d2;
}
</style>
