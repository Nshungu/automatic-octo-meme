<template>
  <footer class="bg-rwanda-darker border-t border-rwanda-border text-white py-8">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 class="text-lg font-bold mb-4">🇷🇼 Kigali Tech Store</h3>
          <p class="text-gray-400 text-sm">Your trusted source for affordable electronics in Rwanda.</p>
        </div>
        <div>
          <h4 class="font-semibold mb-4">Quick Links</h4>
          <ul class="space-y-2 text-sm text-gray-400">
            <li><RouterLink to="/" class="hover:text-rwanda-blue transition-colors">Home</RouterLink></li>
            <li><RouterLink to="/products" class="hover:text-rwanda-blue transition-colors">Products</RouterLink></li>
            <li><RouterLink to="/cart" class="hover:text-rwanda-blue transition-colors">Cart</RouterLink></li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold mb-4">Customer Service</h4>
          <ul class="space-y-2 text-sm text-gray-400">
            <li><RouterLink to="/profile/orders" class="hover:text-rwanda-blue transition-colors">Order Tracking</RouterLink></li>
            <li><RouterLink to="/profile/settings" class="hover:text-rwanda-blue transition-colors">Account Settings</RouterLink></li>
            <li><a href="mailto:support@kigalitechstore.rw" class="hover:text-rwanda-blue transition-colors">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold mb-4">Contact</h4>
          <ul class="space-y-2 text-sm text-gray-400">
            <li>Kigali, Rwanda</li>
            <li>+250 788 123 456</li>
            <li>support@kigalitechstore.rw</li>
          </ul>
        </div>
      </div>
      <div class="border-t border-rwanda-border mt-8 pt-8 text-center text-sm text-gray-400">
        <p>&copy; 2024 Kigali Tech Store. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>
