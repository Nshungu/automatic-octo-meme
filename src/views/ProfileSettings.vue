<template>
  <div>
    <h1 class="text-3xl font-bold mb-8">Account Settings</h1>
    <div class="card p-6 max-w-md">
      <form @submit.prevent="handleSave" class="space-y-4">
        <div>
          <label class="block text-sm font-medium mb-1">Username</label>
          <input v-model="form.username" type="text" class="input-field" required />
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Email</label>
          <input v-model="form.email" type="email" class="input-field" required />
        </div>
        <button type="submit" class="btn-primary w-full">Save Changes</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useToastStore } from '@/stores/toast'

const authStore = useAuthStore()
const toastStore = useToastStore()

const form = ref({
  username: '',
  email: ''
})

onMounted(() => {
  if (authStore.user) {
    form.value = { ...authStore.user }
  }
})

function handleSave() {
  authStore.register(form.value)
  toastStore.show('Settings saved!', 'success')
}
</script>
