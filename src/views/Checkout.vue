<template>
  <div>
    <h1 class="text-3xl font-bold mb-8">Checkout</h1>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div class="space-y-6">
        <div class="card p-6">
          <h2 class="text-xl font-bold mb-4">Shipping Information</h2>
          <form @submit.prevent="handleSubmit" class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-1">Full Name</label>
              <input v-model="form.name" type="text" class="input-field" required />
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Email</label>
              <input v-model="form.email" type="email" class="input-field" required />
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Address</label>
              <input v-model="form.address" type="text" class="input-field" required />
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium mb-1">City</label>
                <input v-model="form.city" type="text" class="input-field" required />
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">Phone</label>
                <input v-model="form.phone" type="tel" class="input-field" required />
              </div>
            </div>
          </form>
        </div>
        <div class="card p-6">
          <h2 class="text-xl font-bold mb-4">Payment</h2>
          <div id="stripe-card-element" class="p-4 border border-rwanda-border rounded-lg bg-white"></div>
          <p v-if="error" class="text-red-500 mt-2">{{ error }}</p>
        </div>
      </div>
      <div class="card p-6 h-fit">
        <h2 class="text-xl font-bold mb-4">Order Summary</h2>
        <div class="space-y-2 mb-4">
          <div v-for="item in cartStore.items" :key="item.id" class="flex justify-between text-sm">
            <span>{{ item.title }} x{{ item.qty }}</span>
            <span>${{ (item.price * item.qty).toFixed(2) }}</span>
          </div>
          <div class="border-t border-rwanda-border pt-2 space-y-2">
            <div class="flex justify-between"><span>Subtotal:</span><span>${{ cartStore.subtotal.toFixed(2) }}</span></div>
            <div class="flex justify-between"><span>Tax (18%):</span><span>${{ cartStore.tax.toFixed(2) }}</span></div>
            <div class="flex justify-between"><span>Shipping:</span><span>${{ cartStore.shipping.toFixed(2) }}</span></div>
            <div class="flex justify-between font-bold text-lg border-t border-rwanda-border pt-2">
              <span>Total:</span><span>${{ cartStore.grandTotal.toFixed(2) }}</span>
            </div>
          </div>
        </div>
        <button @click="handleSubmit" :disabled="processing" class="btn-primary w-full">
          {{ processing ? 'Processing...' : `Pay $${cartStore.grandTotal.toFixed(2)}` }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { loadStripe } from '@stripe/stripe-js'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'
import { useToastStore } from '@/stores/toast'
import axios from 'axios'

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()
const toastStore = useToastStore()

const API_URL = 'https://ubiquitous-fiesta-n352.onrender.com/api'

const form = ref({
  name: authStore.user?.username || '',
  email: authStore.user?.email || '',
  address: '',
  city: '',
  phone: ''
})

const stripe = ref(null)
const cardElement = ref(null)
const clientSecret = ref(null)
const paymentIntentId = ref(null)
const processing = ref(false)
const error = ref(null)

const STRIPE_PUBLISHABLE_KEY = 'pk_test_51TRBqfR6VA7TUWKkWHLPcuiHDHuyfStewDGSDHQIVsQC6m3RAnkqBp2kRNNNztynGVFi94icnQ3XNSa6B46ltUsW00YpXB2cLf'

onMounted(async () => {
  stripe.value = await loadStripe(STRIPE_PUBLISHABLE_KEY)
  const elements = stripe.value.elements()
  cardElement.value = elements.create('card')
  cardElement.value.mount('#stripe-card-element')
  
  // Create PaymentIntent on mount
  await createPaymentIntent()
})

onUnmounted(() => {
  if (cardElement.value) {
    cardElement.value.destroy()
  }
})

async function createPaymentIntent() {
  try {
    const response = await axios.post(`${API_URL}/create-payment-intent`, {
      amount: cartStore.grandTotal,
      currency: 'usd'
    })
    clientSecret.value = response.data.clientSecret
    paymentIntentId.value = response.data.paymentIntentId
  } catch (err) {
    error.value = 'Failed to initialize payment. Please try again.'
    console.error('PaymentIntent creation error:', err)
  }
}

async function handleSubmit(e) {
  e.preventDefault()
  processing.value = true
  error.value = null

  if (!clientSecret.value) {
    error.value = 'Payment not initialized. Please refresh the page.'
    processing.value = false
    return
  }

  try {
    const { error: stripeError, paymentIntent } = await stripe.value.confirmCardPayment(
      clientSecret.value,
      {
        payment_method: {
          card: cardElement.value,
          billing_details: {
            name: form.value.name,
            email: form.value.email
          }
        }
      }
    )

    if (stripeError) {
      error.value = stripeError.message
    } else {
      // Confirm payment with backend and save order
      await confirmPayment(paymentIntent.id)
    }
  } catch (err) {
    error.value = 'Payment failed. Please try again.'
    console.error('Payment error:', err)
  } finally {
    processing.value = false
  }
}

async function confirmPayment(piId) {
  try {
    const orderData = {
      userId: authStore.user?.id || 1,
      items: cartStore.items,
      total: cartStore.grandTotal,
      shipping: form.value
    }

    const response = await axios.post(`${API_URL}/confirm-payment`, {
      paymentIntentId: piId,
      orderData
    })

    if (response.data.success) {
      // Save order to localStorage for frontend display
      const orders = JSON.parse(localStorage.getItem('orders') || '[]')
      orders.push({
        id: response.data.orderId,
        userId: authStore.user?.id || 1,
        items: cartStore.items,
        total: cartStore.grandTotal,
        status: 'Paid',
        date: new Date().toISOString()
      })
      localStorage.setItem('orders', JSON.stringify(orders))

      cartStore.clear()
      toastStore.show('Payment successful!', 'success')
      router.push('/order-success')
    }
  } catch (err) {
    error.value = 'Failed to save order. Please contact support.'
    console.error('Order save error:', err)
  }
}
</script>
