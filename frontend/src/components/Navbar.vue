<script setup lang="ts">
import { useAuthStore } from "../stores/auth"
import { useRouter } from "vue-router"

const auth = useAuthStore()
const router = useRouter()

const logout = () => {
    auth.logout()
    router.push("/login")
}
</script>

<template>
    <nav class="bg-gray-800 text-white px-6 py-3 flex justify-between items-center">
        <div class="font-bold text-lg">
            Smart Task Manager
        </div>

        <div class="space-x-4">
            <router-link v-if="auth.token" to="/" class="hover:underline">
                Dashboard
            </router-link>

            <button v-if="auth.token" @click="logout" class="bg-red-500 px-3 py-1 rounded hover:bg-red-600">
                Logout
            </button>

            <router-link v-else to="/login" class="bg-blue-500 px-3 py-1 rounded hover:bg-blue-600">
                Login
            </router-link>
        </div>
    </nav>
</template>