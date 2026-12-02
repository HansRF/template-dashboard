<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import Card from '@/components/ui/Card.vue'
import CardContent from '@/components/ui/CardContent.vue'
import Button from '@/components/ui/Button.vue'
import { Plus, Calendar, User, Pencil, Trash2, X } from 'lucide-vue-next'
import { createId, crmData, type Task, type TaskStatus } from '@/composables/useCrmStore'

const columns: Array<{ status: TaskStatus; label: string }> = [
  { status: 'todo', label: 'TO DO' },
  { status: 'in-progress', label: 'IN PROGRESS' },
  { status: 'completed', label: 'COMPLETED' }
]
const showForm = ref(false)
const editingId = ref<string | null>(null)
const form = reactive<{ title: string; description: string; due: string; assignee: string; status: TaskStatus }>({
  title: '',
  description: '',
  due: '',
  assignee: 'John Doe',
  status: 'todo'
})
if (useRoute().query.create === '1') showForm.value = true

const tasksForStatus = (status: TaskStatus) => crmData.value.tasks.filter((task) => task.status === status)

const resetForm = () => {
  Object.assign(form, { title: '', description: '', due: '', assignee: 'John Doe', status: 'todo' })
  editingId.value = null
  showForm.value = false
}

const startEdit = (task: Task) => {
  Object.assign(form, task)
  editingId.value = task.id
  showForm.value = true
}

const saveTask = () => {
  const values = {
    title: form.title.trim(),
    description: form.description.trim(),
    due: form.due.trim(),
    assignee: form.assignee.trim(),
    status: form.status
  }
  if (!values.title) return
  if (editingId.value) {
    const task = crmData.value.tasks.find((item) => item.id === editingId.value)
    if (task) Object.assign(task, values)
  } else {
    crmData.value.tasks.unshift({ id: createId('task'), ...values })
  }
  resetForm()
}

const toggleCompleted = (task: Task) => {
  task.status = task.status === 'completed' ? 'todo' : 'completed'
}

const deleteTask = (task: Task) => {
  if (!window.confirm(`Delete "${task.title}"?`)) return
  crmData.value.tasks = crmData.value.tasks.filter((item) => item.id !== task.id)
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-xl font-bold tracking-tight">Tasks</h1>
        <p class="text-muted-foreground">Manage your todo list and assignments</p>
      </div>
      <Button size="sm" @click="showForm = !showForm; editingId = null">
        <Plus class="mr-2 h-4 w-4" />
        Add Task
      </Button>
    </div>

    <Card v-if="showForm" class="p-5">
      <div class="mb-4 flex items-center justify-between">
        <h2 class="font-semibold">{{ editingId ? 'Edit task' : 'Add task' }}</h2>
        <button class="rounded p-1 text-slate-400 hover:bg-slate-100" aria-label="Close form" @click="resetForm"><X :size="18" /></button>
      </div>
      <form class="grid gap-3 sm:grid-cols-2" @submit.prevent="saveTask">
        <input v-model="form.title" required placeholder="Task title" class="rounded-md border border-input bg-background px-3 py-2 text-sm" />
        <input v-model="form.due" placeholder="Due date or time" class="rounded-md border border-input bg-background px-3 py-2 text-sm" />
        <textarea v-model="form.description" placeholder="Description" rows="2" class="rounded-md border border-input bg-background px-3 py-2 text-sm sm:col-span-2"></textarea>
        <input v-model="form.assignee" placeholder="Assignee" class="rounded-md border border-input bg-background px-3 py-2 text-sm" />
        <select v-model="form.status" class="rounded-md border border-input bg-background px-3 py-2 text-sm">
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="completed">Completed</option>
        </select>
        <div class="flex gap-2 sm:col-span-2">
          <Button size="sm" type="submit">{{ editingId ? 'Save task' : 'Create task' }}</Button>
          <Button size="sm" type="button" variant="outline" @click="resetForm">Cancel</Button>
        </div>
      </form>
    </Card>

    <div class="grid gap-4 md:grid-cols-3">
      <section v-for="column in columns" :key="column.status" class="space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="font-semibold text-xs tracking-wide text-muted-foreground">{{ column.label }}</h2>
          <span class="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">{{ tasksForStatus(column.status).length }}</span>
        </div>
        <Card v-for="task in tasksForStatus(column.status)" :key="task.id">
          <CardContent class="pt-4">
            <div class="flex items-start gap-3">
              <input
                type="checkbox"
                :checked="task.status === 'completed'"
                :aria-label="`Mark ${task.title} ${task.status === 'completed' ? 'incomplete' : 'complete'}`"
                class="mt-1 h-4 w-4 rounded border-input accent-emerald-600"
                @change="toggleCompleted(task)"
              />
              <div class="min-w-0 flex-1">
                <h3 class="mb-1 font-semibold" :class="task.status === 'completed' && 'text-muted-foreground line-through'">{{ task.title }}</h3>
                <p class="mb-3 text-sm text-muted-foreground">{{ task.description }}</p>
                <div class="space-y-1">
                  <div class="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar class="h-3 w-3" />
                    <span>{{ task.due || 'No due date' }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-xs text-muted-foreground">
                    <User class="h-3 w-3" />
                    <span>{{ task.assignee || 'Unassigned' }}</span>
                  </div>
                </div>
              </div>
              <div class="flex shrink-0 gap-0.5">
                <button class="rounded p-1.5 text-slate-400 hover:bg-slate-100" :aria-label="`Edit ${task.title}`" @click="startEdit(task)"><Pencil :size="14" /></button>
                <button class="rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600" :aria-label="`Delete ${task.title}`" @click="deleteTask(task)"><Trash2 :size="14" /></button>
              </div>
            </div>
            <select v-model="task.status" :aria-label="`Status for ${task.title}`" class="mt-3 w-full rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-600">
              <option value="todo">To do</option>
              <option value="in-progress">In progress</option>
              <option value="completed">Completed</option>
            </select>
          </CardContent>
        </Card>
        <Card v-if="!tasksForStatus(column.status).length" class="border-dashed p-5 text-center text-xs text-slate-400">
          No tasks in this column
        </Card>
      </section>
    </div>
  </div>
</template>
