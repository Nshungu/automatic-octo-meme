import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useWishlistStore = defineStore('wishlist', () => {
  const items = ref(JSON.parse(localStorage.getItem('wishlist')) || [])

  function add(product) {
    if (!items.value.find(item => item.id === product.id)) {
      items.value.push(product)
    }
  }

  function remove(id) {
    items.value = items.value.filter(item => item.id !== id)
  }

  function toggle(product) {
    const exists = items.value.find(item => item.id === product.id)
    if (exists) {
      remove(product.id)
    } else {
      add(product)
    }
  }

  function isInWishlist(id) {
    return items.value.some(item => item.id === id)
  }

  watch(items, (newItems) => {
    localStorage.setItem('wishlist', JSON.stringify(newItems))
  }, { deep: true })

  return { items, add, remove, toggle, isInWishlist }
})
