<template>
  <div v-if="product">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <img :src="product.image" :alt="product.title" class="w-full h-96 object-contain p-8 bg-rwanda-darker rounded-lg border border-rwanda-border" />
      </div>
      <div>
        <h1 class="text-3xl font-bold mb-4">{{ product.title }}</h1>
        <p class="text-gray-400 mb-4">{{ product.description }}</p>
        <div class="flex items-center mb-4">
          <div class="flex text-rwanda-yellow text-xl">
            <span v-for="n in 5" :key="n">{{ n <= Math.round(product.rating?.rate || 0) ? '★' : '☆' }}</span>
          </div>
          <span class="text-gray-400 ml-2">({{ product.rating?.count || 0 }} reviews)</span>
        </div>
        <p class="text-4xl font-bold text-rwanda-green mb-6">${{ product.price.toFixed(2) }}</p>
        <p class="text-sm text-gray-400 mb-6">Category: {{ product.category }}</p>
        <div class="flex gap-4">
          <button @click="addToCart" class="btn-primary flex-1">Add to Cart</button>
          <button @click="toggleWishlist" class="btn-secondary flex-1">
            {{ isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist' }}
          </button>
        </div>
      </div>
    </div>
  </div>
  <div v-else-if="productsStore.loading" class="flex justify-center">
    <LoadingSpinner />
  </div>
  <div v-else class="text-center py-8 text-gray-400">Product not found</div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'
import { useToastStore } from '@/stores/toast'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const route = useRoute()
const router = useRouter()
const productsStore = useProductsStore()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const toastStore = useToastStore()

const product = ref(null)
const isInWishlist = computed(() => wishlistStore.isInWishlist(Number(route.params.id)))

async function loadProduct() {
  product.value = await productsStore.fetchProductById(route.params.id)
}

function addToCart() {
  cartStore.add(product.value)
  toastStore.show('Added to cart!', 'success')
}

function toggleWishlist() {
  wishlistStore.toggle(product.value)
  toastStore.show(isInWishlist.value ? 'Removed from wishlist' : 'Added to wishlist', 'success')
}

onMounted(() => {
  loadProduct()
})
</script>
