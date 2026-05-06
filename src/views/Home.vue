<template>
  <div>
    <section class="bg-gradient-to-r from-rwanda-blue to-blue-600 text-white py-20">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-4xl md:text-6xl font-bold mb-4">Welcome to Kigali Tech Store</h1>
        <p class="text-xl mb-8">Affordable electronics delivered across Rwanda</p>
        <RouterLink to="/products" class="btn-secondary inline-block">Shop Now</RouterLink>
      </div>
    </section>

    <section class="py-12">
      <div class="container mx-auto px-4">
        <h2 class="text-2xl font-bold mb-8 text-center">Shop by Category</h2>
        <div v-if="productsStore.loading" class="flex justify-center">
          <LoadingSpinner />
        </div>
        <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <RouterLink
            v-for="category in productsStore.categories"
            :key="category"
            :to="{ name: 'Products', query: { category } }"
            class="card p-6 text-center hover:shadow-lg transition-shadow hover:border-rwanda-blue"
          >
            <div class="text-3xl mb-2">{{ getCategoryIcon(category) }}</div>
            <h3 class="font-semibold capitalize">{{ category }}</h3>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="py-12 bg-rwanda-gray">
      <div class="container mx-auto px-4">
        <h2 class="text-2xl font-bold mb-8 text-center">Featured Products</h2>
        <div v-if="productsStore.loading" class="flex justify-center">
          <LoadingSpinner />
        </div>
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <ProductCard
            v-for="product in featuredProducts"
            :key="product.id"
            :product="product"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useProductsStore } from '@/stores/products'
import ProductCard from '@/components/ProductCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const productsStore = useProductsStore()

const featuredProducts = computed(() => productsStore.products.slice(0, 8))

function getCategoryIcon(category) {
  const icons = {
    "electronics": "📱",
    "jewelery": "💎",
    "men's clothing": "👔",
    "women's clothing": "👗"
  }
  return icons[category] || "📦"
}

onMounted(() => {
  productsStore.fetchProducts()
  productsStore.fetchCategories()
})
</script>
