<template>
  <div class="products-page">
    <div class="container">
      <div class="header">
        <div>
          <p class="subtitle">OUR COLLECTION</p>
          <h1>Featured Products</h1>
        </div>

        <button class="refresh-btn" @click="fetchProducts">
          ↻ Refresh
        </button>
      </div>

      <div v-if="products.length" class="product-grid">
        <div
          v-for="pro in products"
          :key="pro.id"
          class="product-card"
        >
          <div class="image-wrapper">
            <img :src="pro.image" :alt="pro.title" />
            <span class="category">
              {{ pro.category }}
            </span>
          </div>

          <div class="product-content">
            <h2>{{ pro.title }}</h2>

            <p class="description">
              {{ pro.description }}
            </p>

            <div class="bottom">
              <span class="price">
                ${{ pro.price }}
              </span>

              <button class="cart-btn">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="loading">
        <div class="spinner"></div>
        <p>Loading products...</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'

interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
}

const products = ref<Product[]>([])

const fetchProducts = async () => {
  try {
    const res = await axios.get<Product[]>(
      'https://fakestoreapi.com/products'
    )

    products.value = res.data
  } catch (error) {
    console.error('Fetch API failed:', error)
  }
}

onMounted(() => {
  fetchProducts()
})
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.products-page {
  min-height: 100vh;
  background: #f7f8fc;
  padding: 60px 20px;
  font-family:
    Inter,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Header */

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 40px;
}

.subtitle {
  margin: 0 0 8px;
  color: #6366f1;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 2px;
}

.header h1 {
  margin: 0;
  color: #111827;
  font-size: 36px;
  font-weight: 800;
}

/* Refresh */

.refresh-btn {
  border: none;
  border-radius: 12px;
  background: #111827;
  color: white;
  padding: 12px 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.refresh-btn:hover {
  background: #4f46e5;
  transform: translateY(-2px);
}

/* Grid */

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

/* Card */

.product-card {
  overflow: hidden;
  border: 1px solid #e5e7eb;
  border-radius: 20px;
  background: white;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.05);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.product-card:hover {
  transform: translateY(-7px);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.1);
}

/* Image */

.image-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 260px;
  padding: 25px;
  background: #f9fafb;
}

.image-wrapper img {
  width: 100%;
  height: 210px;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.product-card:hover .image-wrapper img {
  transform: scale(1.06);
}

/* Category */

.category {
  position: absolute;
  top: 15px;
  left: 15px;
  border-radius: 20px;
  background: #6366f1;
  color: white;
  padding: 6px 10px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
}

/* Content */

.product-content {
  padding: 20px;
}

.product-content h2 {
  display: -webkit-box;
  overflow: hidden;
  margin: 0 0 10px;
  color: #111827;
  font-size: 17px;
  line-height: 1.4;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.description {
  display: -webkit-box;
  overflow: hidden;
  min-height: 63px;
  margin: 0 0 20px;
  color: #6b7280;
  font-size: 13px;
  line-height: 1.6;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}

/* Bottom */

.bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.price {
  color: #111827;
  font-size: 21px;
  font-weight: 800;
}

.cart-btn {
  border: none;
  border-radius: 10px;
  background: #6366f1;
  color: white;
  padding: 10px 13px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s ease;
}

.cart-btn:hover {
  background: #4f46e5;
}

/* Loading */

.loading {
  display: flex;
  min-height: 400px;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  color: #6b7280;
}

.spinner {
  width: 35px;
  height: 35px;
  margin-bottom: 15px;
  border: 4px solid #e5e7eb;
  border-top-color: #6366f1;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Tablet */

@media (max-width: 1000px) {
  .product-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Mobile */

@media (max-width: 750px) {
  .products-page {
    padding: 40px 15px;
  }

  .header {
    align-items: flex-start;
    flex-direction: column;
    gap: 20px;
  }

  .header h1 {
    font-size: 30px;
  }

  .product-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 500px) {
  .product-grid {
    grid-template-columns: 1fr;
  }

  .image-wrapper {
    height: 300px;
  }

  .image-wrapper img {
    height: 250px;
  }
}
</style>