<script setup lang="ts">
import Navbar from "./components/Navbar.vue"
import { useRoute } from "vue-router"
import { computed } from "vue"

const route = useRoute()

// ✅ reactive แน่นอน
const hideNavbar = computed(() => route.meta.hideNavbar)
</script>

<template>
  <div>
    <Navbar v-if="!hideNavbar" />

    <main style="padding: 20px;">
      <router-view />
    </main>
  </div>
</template>