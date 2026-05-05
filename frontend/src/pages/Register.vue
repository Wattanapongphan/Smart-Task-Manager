<script setup lang="ts">
import { ref } from "vue"
import { useAuthStore } from "../stores/auth"
import { useRouter } from "vue-router"

const name = ref("")
const email = ref("")
const password = ref("")
const confirmPassword = ref("")
const error = ref("")
const loading = ref(false)

const auth = useAuthStore()
const router = useRouter()

const handleRegister = async () => {
  // Validate inputs
  if (!name.value || !email.value || !password.value || !confirmPassword.value) {
    error.value = "กรุณากรอกข้อมูลทั้งหมด"
    return
  }

  if (password.value !== confirmPassword.value) {
    error.value = "รหัสผ่านไม่ตรงกัน"
    return
  }

  if (password.value.length < 6) {
    error.value = "รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร"
    return
  }

  try {
    loading.value = true
    error.value = ""
    
    await auth.register(name.value, email.value, password.value)
    
    // Auto login after successful registration
    await auth.login(email.value, password.value)
    router.push("/")
  } catch (err: any) {
    error.value = err.response?.data?.message || "เกิดข้อผิดพลาด"
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="bg-white p-8 rounded shadow w-96 text-gray-800">
      <h2 class="text-2xl font-bold mb-6 text-center text-black">สมัครสมาชิก</h2>

      <!-- Error message -->
      <div v-if="error" class="mb-4 p-3 bg-red-100 text-red-700 rounded">
        {{ error }}
      </div>

      <!-- Name input -->
      <div class="mb-3">
        <label class="block text-sm font-medium mb-1">ชื่อ</label>
        <input 
          v-model="name" 
          placeholder="กรุณากรอกชื่อ" 
          class="w-full border p-2 rounded text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
      </div>

      <!-- Email input -->
      <div class="mb-3">
        <label class="block text-sm font-medium mb-1">อีเมล</label>
        <input 
          v-model="email" 
          type="email"
          placeholder="กรุณากรอกอีเมล" 
          class="w-full border p-2 rounded text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
      </div>

      <!-- Password input -->
      <div class="mb-3">
        <label class="block text-sm font-medium mb-1">รหัสผ่าน</label>
        <input 
          v-model="password" 
          type="password" 
          placeholder="กรุณากรอกรหัสผ่าน" 
          class="w-full border p-2 rounded text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
      </div>

      <!-- Confirm Password input -->
      <div class="mb-6">
        <label class="block text-sm font-medium mb-1">ยืนยันรหัสผ่าน</label>
        <input 
          v-model="confirmPassword" 
          type="password" 
          placeholder="ยืนยันรหัสผ่าน" 
          class="w-full border p-2 rounded text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
      </div>

      <!-- Register button -->
      <button 
        @click="handleRegister" 
        :disabled="loading"
        class="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 disabled:bg-gray-400 transition"
      >
        {{ loading ? "กำลังสมัครสมาชิก..." : "สมัครสมาชิก" }}
      </button>

      <!-- Login link -->
      <p class="text-center mt-4 text-sm">
        มีบัญชีแล้ว? 
        <router-link to="/login" class="text-blue-500 hover:text-blue-700 font-medium">
          เข้าสู่ระบบ
        </router-link>
      </p>
    </div>
  </div>
</template>
