<template>
    <div>
        <!-- Hero -->
        <section class="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
            <div class="max-w-6xl mx-auto px-4 py-24 text-center">
                <h1 class="text-4xl md:text-6xl font-bold mb-4">
                    Welcome to <span class="text-amber-400">TechShop</span>
                </h1>
                <p class="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-8">
                    Discover the latest gadgets, laptops, smartphones and more — premium quality at the best prices.
                </p>
                <router-link to="/products"
                    class="inline-block bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold px-8 py-3 rounded-lg transition">
                    Shop Now
                </router-link>
            </div>
        </section>

        <!-- Features -->
        <section class="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div class="bg-white rounded-xl shadow p-6 text-center border border-slate-100">
                <div class="text-4xl mb-3">🚚</div>
                <h3 class="font-bold text-lg mb-1">Fast Delivery</h3>
                <p class="text-slate-500 text-sm">Free shipping on orders over $50.</p>
            </div>
            <div class="bg-white rounded-xl shadow p-6 text-center border border-slate-100">
                <div class="text-4xl mb-3">🔒</div>
                <h3 class="font-bold text-lg mb-1">Secure Payment</h3>
                <p class="text-slate-500 text-sm">100% safe and encrypted checkout.</p>
            </div>
            <div class="bg-white rounded-xl shadow p-6 text-center border border-slate-100">
                <div class="text-4xl mb-3">💬</div>
                <h3 class="font-bold text-lg mb-1">24/7 Support</h3>
                <p class="text-slate-500 text-sm">We're always here to help you.</p>
            </div>
        </section>

        <!-- Featured Products -->
        <section class="max-w-6xl mx-auto px-4 pb-20">
            <h2 class="text-3xl font-bold text-center mb-10">Featured Products</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div v-for="pro in featured" :key="pro.id"
                    class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group">
                    <div class="overflow-hidden h-48 bg-slate-100">
                        <img :src="pro.gallery.img1" :alt="pro.name"
                            class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                    </div>
                    <div class="p-4">
                        <h3 class="font-semibold text-lg">{{ pro.name }}</h3>
                        <p class="text-amber-600 font-bold mt-1">${{ pro.price }}</p>
                    </div>
                </div>
            </div>
            <div class="text-center mt-10">
                <router-link to="/products"
                    class="inline-block bg-slate-900 hover:bg-slate-700 text-white font-semibold px-8 py-3 rounded-lg transition">
                    View All Products
                </router-link>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { products } from '../data/Product';

const featured = computed(() => products.slice(0, 4));
</script>

<style lang="scss" scoped>

</style>
