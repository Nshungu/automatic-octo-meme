<template>
  <div>
    <h1 class="text-3xl font-bold mb-4">All Products</h1>
    <div class="flex flex-wrap gap-4 items-center mb-6">
      <select v-model="selectedCategory" class="input-field w-auto">
        <option value="">All Categories</option>
        <option v-for="cat in productsStore.categories" :key="cat" :value="cat">
          {{ cat.charAt(0).toUpperCase() + cat.slice(1) }}
        </option>
      </select>
      <select v-model="sortBy" class="input-field w-auto">
        <option value="default">Default</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="rating">Highest Rated</option>
      </select>
    </div>
    <div v-if="productsStore.loading" class="flex justify-center">
      <LoadingSpinner />
    </div>
    <div v-else-if="filteredProducts.length === 0" class="text-center py-8 text-gray-400">
      No products found
    </div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      <ProductCard v-for="product in filteredProducts" :key="product.id" :product="product" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '@/stores/products'
import ProductCard from '@/components/ProductCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const route = useRoute()
const productsStore = useProductsStore()
const selectedCategory = ref(route.query.category || '')
const sortBy = ref('default')

const filteredProducts = computed(() => {
  let products = [...productsStore.products]
  
  if (selectedCategory.value) {
    products = products.filter(p => p.category === selectedCategory.value)
  }
  
  if (sortBy.value === 'price-low') {
    products.sort((a, b) => a.price - b.price)
  } else if (sortBy.value === 'price-high') {
    products.sort((a, b) => b.price - a.price)
  } else if (sortBy.value === 'rating') {
    products.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
  }
  
  return products
})

watch(() => route.query.category, (newCat) => {
  selectedCategory.value = newCat || ''
})

onMounted(() => {
  if (productsStore.products.length === 0) {
    productsStore.fetchProducts()
  }
  if (productsStore.categories.length === 0) {
    productsStore.fetchCategories()
  }
})
</script>
