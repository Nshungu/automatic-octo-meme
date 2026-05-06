<template>
  <div>
    <h1 class="text-3xl font-bold mb-8">Shopping Cart</h1>
    <div v-if="cartStore.items.length === 0" class="text-center py-8">
      <p class="text-gray-400 mb-4">Your cart is empty</p>
      <RouterLink to="/products" class="btn-primary inline-block">Continue Shopping</RouterLink>
    </div>
    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2 space-y-4">
        <div v-for="item in cartStore.items" :key="item.id" class="card p-4 flex gap-4">
          <img :src="item.image" :alt="item.title" class="w-24 h-24 object-contain bg-rwanda-darker" />
          <div class="flex-1">
            <h3 class="font-semibold">{{ item.title }}</h3>
            <p class="text-rwanda-green font-bold">${{ item.price.toFixed(2) }}</p>
            <div class="flex items-center gap-2 mt-2">
              <button @click="updateQty(item.id, item.qty - 1)" class="px-2 py-1 border border-rwanda-border rounded hover:bg-rwanda-border">-</button>
              <span>{{ item.qty }}</span>
              <button @click="updateQty(item.id, item.qty + 1)" class="px-2 py-1 border border-rwanda-border rounded hover:bg-rwanda-border">+</button>
            </div>
          </div>
          <button @click="removeItem(item.id)" class="text-red-500 hover:text-red-400">Remove</button>
        </div>
      </div>
      <div class="card p-6 h-fit">
        <h2 class="text-xl font-bold mb-4">Order Summary</h2>
        <div class="space-y-2 mb-4">
          <div class="flex justify-between"><span>Subtotal:</span><span>${{ cartStore.subtotal.toFixed(2) }}</span></div>
          <div class="flex justify-between"><span>Tax (18%):</span><span>${{ cartStore.tax.toFixed(2) }}</span></div>
          <div class="flex justify-between"><span>Shipping:</span><span>${{ cartStore.shipping.toFixed(2) }}</span></div>
          <div class="flex justify-between font-bold text-lg border-t border-rwanda-border pt-2">
            <span>Total:</span><span>${{ cartStore.grandTotal.toFixed(2) }}</span>
          </div>
        </div>
        <RouterLink to="/checkout" class="btn-primary block text-center">Proceed to Checkout</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'
import { useToastStore } from '@/stores/toast'

const cartStore = useCartStore()
const toastStore = useToastStore()

function updateQty(id, qty) {
  if (qty < 1) {
    cartStore.remove(id)
    toastStore.show('Item removed from cart', 'info')
  } else {
    cartStore.updateQty(id, qty)
  }
}

function removeItem(id) {
  cartStore.remove(id)
  toastStore.show('Item removed from cart', 'info')
}
</script>
