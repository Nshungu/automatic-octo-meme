import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

const API_URL = 'https://fakestoreapi.com'

export const useProductsStore = defineStore('products', () => {
  const products = ref([])
  const categories = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function fetchProducts() {
    loading.value = true
    try {
      const response = await axios.get(`${API_URL}/products`)
      products.value = response.data
    } catch (err) {
      error.value = 'Failed to fetch products'
    } finally {
      loading.value = false
    }
  }

  async function fetchCategories() {
    try {
      const response = await axios.get(`${API_URL}/products/categories`)
      categories.value = response.data
    } catch (err) {
      error.value = 'Failed to fetch categories'
    }
  }

  async function fetchProductsByCategory(category) {
    loading.value = true
    try {
      const response = await axios.get(`${API_URL}/products/category/${category}`)
      return response.data
    } catch (err) {
      error.value = 'Failed to fetch products'
    } finally {
      loading.value = false
    }
  }

  async function fetchProductById(id) {
    loading.value = true
    try {
      const response = await axios.get(`${API_URL}/products/${id}`)
      return response.data
    } catch (err) {
      error.value = 'Failed to fetch product'
    } finally {
      loading.value = false
    }
  }

  return { products, categories, loading, error, fetchProducts, fetchCategories, fetchProductsByCategory, fetchProductById }
})
