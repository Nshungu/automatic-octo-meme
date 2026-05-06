<template>
  <div>
    <h1 class="text-3xl font-bold mb-8">Order History</h1>
    <div v-if="orders.length === 0" class="text-center py-8 text-gray-500">
      No orders yet
    </div>
    <div v-else class="space-y-4">
      <div v-for="order in orders" :key="order.id" class="card p-6">
        <div class="flex justify-between items-start mb-4">
          <div>
            <h3 class="font-bold">Order #{{ order.id }}</h3>
            <p class="text-sm text-gray-500">{{ order.date }}</p>
          </div>
          <span :class="['px-3 py-1 rounded-full text-sm', order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800']">
            {{ order.status }}
          </span>
        </div>
        <div class="border-t pt-4">
          <p class="font-bold">Total: ${{ order.total.toFixed(2) }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const orders = ref([])

onMounted(() => {
  const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
  orders.value = savedOrders.filter(o => o.userId === authStore.user?.id)
})
</script>
