<template>
  <div class="text-center py-16">
    <h1 class="text-6xl font-bold text-rwanda-blue mb-4">404</h1>
    <p class="text-xl text-gray-600 mb-8">Page not found</p>
    <div class="space-x-4">
      <RouterLink to="/" class="btn-primary inline-block">Go Home</RouterLink>
      <button @click="router.back()" class="btn-secondary inline-block">Go Back</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>
