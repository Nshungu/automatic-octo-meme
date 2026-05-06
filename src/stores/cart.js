import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref(JSON.parse(localStorage.getItem('cart')) || [])

  const total = computed(() => items.value.reduce((sum, item) => sum + item.price * item.qty, 0))
  const subtotal = computed(() => total.value)
  const totalItems = computed(() => items.value.reduce((sum, item) => sum + item.qty, 0))
  const tax = computed(() => total.value * 0.18)
  const shipping = computed(() => total.value > 50000 ? 0 : 5000)
  const grandTotal = computed(() => total.value + tax.value + shipping.value)

  function add(product) {
    const existing = items.value.find(item => item.id === product.id)
    if (existing) {
      existing.qty++
    } else {
      items.value.push({ ...product, qty: 1 })
    }
  }

  function remove(id) {
    items.value = items.value.filter(item => item.id !== id)
  }

  function updateQty(id, qty) {
    const item = items.value.find(item => item.id === id)
    if (item) {
      item.qty = Math.max(1, qty)
    }
  }

  function clear() {
    items.value = []
  }

  watch(items, (newItems) => {
    localStorage.setItem('cart', JSON.stringify(newItems))
  }, { deep: true })

  return { items, total, subtotal, totalItems, tax, shipping, grandTotal, add, remove, updateQty, clear }
})
