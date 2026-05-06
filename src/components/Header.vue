<template>
  <header class="bg-rwanda-darker border-b border-rwanda-border text-white shadow-lg sticky top-0 z-50">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <RouterLink to="/" class="text-xl font-bold">🇷🇼 Kigali Tech Store</RouterLink>
        <nav class="hidden md:flex space-x-6">
          <RouterLink to="/" class="hover:text-rwanda-blue transition-colors">Home</RouterLink>
          <RouterLink to="/products" class="hover:text-rwanda-blue transition-colors">Products</RouterLink>
          <RouterLink v-if="authStore.isAuthenticated" to="/profile/orders" class="hover:text-rwanda-blue transition-colors">Orders</RouterLink>
        </nav>
        <div class="flex items-center space-x-4">
          <input v-model="searchQuery" @keyup.enter="handleSearch" placeholder="Search..." class="px-2 py-1 rounded bg-rwanda-gray text-gray-100 border border-rwanda-border w-32 focus:outline-none focus:ring-2 focus:ring-rwanda-blue" />
          <RouterLink to="/wishlist" class="relative hover:text-rwanda-blue transition-colors">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
            <span v-if="wishlistStore.items.length" class="absolute -top-2 -right-2 bg-rwanda-yellow text-xs rounded-full w-5 h-5 flex items-center justify-center text-gray-900">{{ wishlistStore.items.length }}</span>
          </RouterLink>
          <RouterLink to="/cart" class="relative hover:text-rwanda-blue transition-colors">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            <span v-if="cartStore.totalItems" class="absolute -top-2 -right-2 bg-rwanda-yellow text-xs rounded-full w-5 h-5 flex items-center justify-center text-gray-900">{{ cartStore.totalItems }}</span>
          </RouterLink>
          <button v-if="authStore.isAuthenticated" @click="authStore.logout" class="hover:text-rwanda-yellow transition-colors">Logout</button>
          <RouterLink v-else to="/login" class="hover:text-rwanda-yellow transition-colors">Login</RouterLink>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const searchQuery = ref('')

function handleSearch() {
  if (searchQuery.value) {
    router.push({ name: 'Products', query: { search: searchQuery.value } })
  }
}
</script>
