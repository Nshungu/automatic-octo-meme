<template>
  <div class="min-h-[80vh] flex items-center justify-center">
    <div class="card p-8 w-full max-w-md">
      <h1 class="text-2xl font-bold mb-6 text-center">Login</h1>
      
      <div class="mb-6 p-4 bg-rwanda-blue/20 border border-rwanda-blue/30 rounded-lg">
        <p class="text-sm text-blue-300">
          <strong>Test Credentials for FakeStoreAPI:</strong><br>
          Username: <code class="bg-rwanda-darker px-1 rounded">mor_2314</code><br>
          Password: <code class="bg-rwanda-darker px-1 rounded">83r5^_</code>
        </p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-sm font-medium mb-1">Username</label>
          <input v-model="form.username" type="text" class="input-field" required placeholder="mor_2314" />
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Password</label>
          <input v-model="form.password" type="password" class="input-field" required placeholder="83r5^_" />
        </div>
        <button type="submit" :disabled="loading" class="btn-primary w-full">
          {{ loading ? 'Logging in...' : 'Login with API' }}
        </button>
      </form>
      
      <div class="mt-6 pt-4 border-t border-rwanda-border">
        <button @click="handleMockLogin" class="btn-success w-full">
          Mock Login (Demo)
        </button>
        <p class="text-xs text-gray-400 text-center mt-2">Recommended for testing - skips API call</p>
      </div>
      
      <p class="text-center mt-4 text-sm">
        Don't have an account? <RouterLink to="/register" class="text-rwanda-blue hover:underline">Register</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToastStore } from '@/stores/toast'
import api from '@/composables/useApi'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const toastStore = useToastStore()

const form = ref({
  username: '',
  password: ''
})
const loading = ref(false)

async function handleLogin() {
  loading.value = true
  try {
    const response = await api.post('/auth/login', form.value)
    authStore.login({ username: form.value.username }, response.data.token)
    toastStore.show('Login successful!', 'success')
    router.push(route.query.redirect || '/')
  } catch (err) {
    toastStore.show('Invalid credentials', 'error')
  } finally {
    loading.value = false
  }
}

function handleMockLogin() {
  const mockUser = {
    username: form.value.username || 'demo_user',
    email: 'demo@kigalitechstore.rw'
  }
  const mockToken = 'mock_jwt_token_' + Date.now()
  authStore.login(mockUser, mockToken)
  toastStore.show('Mock login successful!', 'success')
  router.push(route.query.redirect || '/')
}
</script>
