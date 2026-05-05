<script setup lang="ts">
import { ref } from "vue"
import { useAuthStore } from "../stores/auth"
import { useRouter } from "vue-router"

const email = ref("")
const password = ref("")
const auth = useAuthStore()
const router = useRouter()

const handleLogin = async () => {
    await auth.login(email.value, password.value)
    router.push("/")
}
</script>

<template>
    <div class="flex items-center justify-center min-h-screen bg-gray-100">
        <div class="bg-white p-6 rounded shadow w-80 text-gray-800">
            <h2 class="text-xl font-bold mb-4 text-center text-black">Login</h2>

            <input v-model="email" placeholder="Email" class="w-full border p-2 mb-3 rounded text-gray-800" />
            <input v-model="password" type="password" placeholder="Password" class="w-full border p-2 mb-4 rounded" />

            <button @click="handleLogin" class="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
                Login
            </button>

            <p class="text-center mt-4 text-sm">
                ยังไม่มีบัญชี? 
                <router-link to="/register" class="text-blue-500 hover:text-blue-700 font-medium">
                    สมัครสมาชิก
                </router-link>
            </p>
        </div>
    </div>
</template>