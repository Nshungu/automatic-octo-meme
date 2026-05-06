<template>
  <div class="text-center py-16">
    <div class="text-6xl mb-4">✅</div>
    <h1 class="text-3xl font-bold mb-4">Order Placed Successfully!</h1>
    <p class="text-gray-600 mb-8">Thank you for your purchase. Your order is being processed.</p>
    <div class="space-x-4">
      <RouterLink to="/products" class="btn-primary inline-block">Continue Shopping</RouterLink>
      <RouterLink to="/profile/orders" class="btn-secondary inline-block">View Orders</RouterLink>
    </div>
  </div>
</template>

<script setup>
</script>
