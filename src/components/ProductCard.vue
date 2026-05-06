<template>
  <div class="card hover:shadow-xl transition-shadow hover:border-rwanda-blue">
    <div class="relative">
      <img
        :src="product.image"
        :alt="product.title"
        class="w-full h-48 object-contain p-4 bg-rwanda-darker"
        loading="lazy"
      />
      <button
        @click="toggleWishlist"
        class="absolute top-2 right-2 p-2 rounded-full bg-rwanda-gray shadow hover:bg-rwanda-border"
        :aria-label="isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'"
      >
        <svg
          class="h-5 w-5"
          :class="isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400'"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>
    </div>
    <div class="p-4">
      <RouterLink :to="{ name: 'ProductDetail', params: { id: product.id } }">
        <h3 class="font-semibold text-sm mb-2 line-clamp-2 hover:text-rwanda-blue">{{ product.title }}</h3>
      </RouterLink>
      <div class="flex items-center mb-2">
        <div class="flex text-rwanda-yellow">
          <span v-for="n in 5" :key="n">{{ n <= Math.round(product.rating?.rate || 0) ? '★' : '☆' }}</span>
        </div>
        <span class="text-xs text-gray-400 ml-2">({{ product.rating?.count || 0 }})</span>
      </div>
      <p class="text-lg font-bold text-rwanda-green">${{ product.price.toFixed(2) }}</p>
      <button
        @click="addToCart"
        class="w-full mt-3 btn-primary text-sm"
        aria-label="Add to cart"
      >
        Add to Cart
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'
import { useToastStore } from '@/stores/toast'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const toastStore = useToastStore()

const isInWishlist = computed(() => wishlistStore.isInWishlist(props.product.id))

function addToCart() {
  cartStore.add(props.product)
  toastStore.show('Added to cart!', 'success')
}

function toggleWishlist() {
  wishlistStore.toggle(props.product)
  toastStore.show(isInWishlist.value ? 'Removed from wishlist' : 'Added to wishlist', 'success')
}
</script>
