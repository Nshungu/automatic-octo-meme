<template>
  <div>
    <h1 class="text-3xl font-bold mb-8">My Wishlist</h1>
    <div v-if="wishlistStore.items.length === 0" class="text-center py-8">
      <p class="text-gray-400 mb-4">Your wishlist is empty</p>
      <RouterLink to="/products" class="btn-primary inline-block">Browse Products</RouterLink>
    </div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      <ProductCard v-for="item in wishlistStore.items" :key="item.id" :product="item" />
    </div>
  </div>
</template>

<script setup>
import { useWishlistStore } from '@/stores/wishlist'
import ProductCard from '@/components/ProductCard.vue'

const wishlistStore = useWishlistStore()
</script>
