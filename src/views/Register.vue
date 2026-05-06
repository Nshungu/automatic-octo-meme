<template>
  <div class="min-h-[80vh] flex items-center justify-center">
    <div class="card p-8 w-full max-w-md">
      <h1 class="text-2xl font-bold mb-6 text-center">Register</h1>
      <form @submit.prevent="handleRegister" class="space-y-4">
        <div>
          <label class="block text-sm font-medium mb-1">Username</label>
          <input v-model="form.username" type="text" class="input-field" required />
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Email</label>
          <input v-model="form.email" type="email" class="input-field" required />
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Password</label>
          <input v-model="form.password" type="password" class="input-field" required />
        </div>
        <button type="submit" :disabled="loading" class="btn-primary w-full">
          {{ loading ? 'Registering...' : 'Register' }}
        </button>
      </form>
      <p class="text-center mt-4 text-sm">
        Already have an account? <RouterLink to="/login" class="text-rwanda-blue hover:underline">Login</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToastStore } from '@/stores/toast'
import api from '@/composables/useApi'

const router = useRouter()
const authStore = useAuthStore()
const toastStore = useToastStore()

const form = ref({
  username: '',
  email: '',
  password: ''
})
const loading = ref(false)

async function handleRegister() {
  loading.value = true
  try {
    const response = await api.post('/users', form.value)
    authStore.register(response.data)
    toastStore.show('Registration successful! Please login.', 'success')
    router.push('/login')
  } catch (err) {
    toastStore.show('Registration failed', 'error')
  } finally {
    loading.value = false
  }
}
</script>
