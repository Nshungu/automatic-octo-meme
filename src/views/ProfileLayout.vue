<template>
  <div class="container mx-auto px-4 py-8">
    <div class="flex flex-col md:flex-row gap-8">
      <aside class="md:w-64">
        <div class="card p-6">
          <h2 class="text-xl font-bold mb-4">My Account</h2>
          <nav class="space-y-2">
            <RouterLink to="/profile/orders" class="block py-2 px-4 rounded hover:bg-rwanda-border transition-colors">Orders</RouterLink>
            <RouterLink to="/profile/settings" class="block py-2 px-4 rounded hover:bg-rwanda-border transition-colors">Settings</RouterLink>
            <button @click="authStore.logout" class="w-full text-left py-2 px-4 rounded hover:bg-rwanda-border transition-colors text-red-500">Logout</button>
          </nav>
        </div>
      </aside>
      <main class="flex-1">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>
