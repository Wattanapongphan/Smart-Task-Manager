<script setup lang="ts">
import { ref, onMounted } from "vue"
import { useTaskStore } from "../stores/task"

const taskStore = useTaskStore()
const title = ref("")

const editingId = ref<string | null>(null)
const editTitle = ref("")

onMounted(() => {
    taskStore.fetchTasks()
})

const addTask = async () => {
    if (!title.value) return
    await taskStore.createTask(title.value)
    title.value = ""
}

const startEdit = (task: any) => {
    editingId.value = task._id
    editTitle.value = task.title
}

const saveEdit = async (id: string) => {
    await taskStore.updateTask(id, { title: editTitle.value })
    editingId.value = null
}

const removeTask = async (id: string) => {
    if (!confirm("Delete this task?")) return
    await taskStore.deleteTask(id)
}
</script>

<template>
    <div class="max-w-2xl mx-auto">
        <h2 class="text-2xl font-bold mb-4">Dashboard</h2>

        <!-- Add Task -->
        <div class="flex gap-2 mb-4">
            <input v-model="title" placeholder="New task" class="flex-1 border p-2 rounded" />
            <button @click="addTask" class="bg-green-500 text-white px-4 rounded">
                Add
            </button>
        </div>

        <!-- Task List -->
        <div class="space-y-2">
            <div v-for="task in taskStore.tasks" :key="task._id"
                class="bg-white p-3 rounded shadow flex justify-between items-center">
                <div v-if="editingId === task._id">
                    <input v-model="editTitle" class="border p-1 rounded" />
                    <button @click="saveEdit(task._id)" class="ml-2 text-green-600">
                        Save
                    </button>
                </div>

                <div v-else>
                    <span class="font-medium">{{ task.title }}</span>
                    <span class="ml-2 text-sm text-gray-500">
                        ({{ task.status }})
                    </span>
                </div>

                <div class="space-x-2">
                    <button @click="startEdit(task)" class="text-blue-500">
                        Edit
                    </button>
                    <button @click="removeTask(task._id)" class="text-red-500">
                        Delete
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>