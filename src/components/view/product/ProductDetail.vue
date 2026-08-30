<template>
    <div class="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-amber-50/60 text-slate-800">

        <!-- Breadcrumb -->
        <div class="bg-white/80 backdrop-blur border-b border-slate-200 sticky top-16 z-30">
            <div class="max-w-6xl mx-auto px-4 py-3 text-sm flex flex-wrap items-center gap-2 text-slate-500">
                <router-link to="/" class="flex items-center gap-1 hover:text-amber-600 transition">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    Home
                </router-link>
                <span class="text-slate-300">/</span>
                <router-link to="/products" class="hover:text-amber-600 transition">Products</router-link>
                <span class="text-slate-300">/</span>
                <span class="text-slate-800 font-medium truncate">{{ product?.name }}</span>
            </div>
        </div>

        <!-- Not found -->
        <div v-if="!product" class="max-w-6xl mx-auto px-4 py-32 text-center">
            <div class="text-7xl mb-6 animate-pulse">🔍</div>
            <h1 class="text-4xl font-bold text-slate-900 mb-3">Product not found</h1>
            <p class="text-slate-500 mb-10">The product you're looking for doesn't exist or has been removed.</p>
            <router-link to="/products"
                class="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-700 text-white font-semibold px-10 py-4 rounded-2xl shadow-xl shadow-slate-900/20 transition hover:-translate-y-0.5">
                ← Back to Products
            </router-link>
        </div>

        <!-- Product Detail -->
        <div v-else class="max-w-6xl mx-auto px-4 py-10">

            <!-- Hero card -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                <!-- Gallery -->
                <div>
                    <div class="relative group rounded-3xl overflow-hidden bg-white shadow-lg shadow-slate-900/5 border border-slate-200/70">
                        <!-- shimmer frame -->
                        <div class="aspect-square overflow-hidden">
                            <img :src="activeImage" :alt="product.name" :key="activeImage"
                                class="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-105" />
                        </div>

                        <span
                            class="absolute top-5 left-5 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-900 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-lg shadow-amber-500/30">
                            ★ TechShop Exclusive
                        </span>
                        <span v-if="product.qty > 0"
                            class="absolute bottom-5 left-5 bg-white/90 backdrop-blur text-green-700 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow">
                            <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            In stock
                        </span>
                    </div>

                    <!-- Thumbnails -->
                    <div class="mt-4 grid grid-cols-5 gap-3">
                        <button v-for="img in images" :key="img" @click="activeImage = img"
                            class="group-thumb aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-300 focus:outline-none hover:-translate-y-1"
                            :class="activeImage === img
                                ? 'border-amber-500 ring-4 ring-amber-500/20 shadow-lg shadow-amber-500/10'
                                : 'border-transparent hover:border-slate-300 hover:shadow-md'">
                            <img :src="img" :alt="product.name"
                                class="w-full h-full object-cover" />
                        </button>
                    </div>
                </div>

                <!-- Info -->
                <div class="lg:pt-2">
                    <span
                        class="inline-block text-xs font-semibold tracking-widest uppercase text-amber-600 bg-amber-100/80 px-3 py-1 rounded-full mb-3">
                        🏷️ Best Seller
                    </span>

                    <h1 class="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3 leading-tight tracking-tight">
                        {{ product.name }}
                    </h1>

                    <div class="flex flex-wrap items-center gap-2 text-sm mb-5">
                        <span class="text-amber-500 text-lg tracking-tight">★★★★★</span>
                        <span class="font-bold text-slate-800">4.9</span>
                        <span class="text-slate-300">•</span>
                        <span class="text-slate-500">128 verified reviews</span>
                    </div>

                    <p class="text-slate-600 leading-relaxed mb-6 text-lg">{{ product.description }}</p>

                    <!-- Price -->
                    <div class="flex items-end gap-3 mb-2">
                        <span class="text-5xl font-black text-slate-900 tracking-tight">${{ product.price }}</span>
                        <span class="text-slate-400 line-through text-xl">${{ originalPrice }}</span>
                        <span
                            class="mb-1.5 bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">SAVE 20%</span>
                    </div>
                    <p class="text-xs text-slate-400 mb-6">Prices are tax inclusive</p>

                    <!-- Stock bar -->
                    <div class="mb-6">
                        <div class="flex items-center justify-between text-sm font-semibold mb-1.5">
                            <span :class="product.qty > 0 ? 'text-green-700' : 'text-red-600'">
                                {{ product.qty > 0 ? `In Stock — ${product.qty} available` : 'Out of Stock' }}
                            </span>
                            <span class="text-slate-400">{{ product.qty > 0 ? Math.min(100, (product.qty / 10)) + '%' : '0%' }}</span>
                        </div>
                        <div class="h-2 rounded-full bg-slate-200 overflow-hidden">
                            <div class="h-full rounded-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-700"
                                :style="{ width: product.qty > 0 ? Math.min(100, product.qty / 10) + '%' : '0%' }"></div>
                        </div>
                    </div>

                    <!-- Quantity + CTA -->
                    <div class="flex flex-wrap items-center gap-4 mb-8">
                        <div
                            class="flex items-center rounded-2xl overflow-hidden bg-white border-2 border-slate-200 shadow-sm">
                            <button @click="decrease" aria-label="Decrease quantity"
                                class="w-12 h-12 text-2xl text-slate-500 hover:bg-slate-50 active:bg-slate-100 transition grid place-items-center">−</button>
                            <span class="w-14 text-center font-extrabold text-xl text-slate-900">{{ qty }}</span>
                            <button @click="increase" aria-label="Increase quantity"
                                class="w-12 h-12 text-2xl text-slate-500 hover:bg-slate-50 active:bg-slate-100 transition grid place-items-center">+</button>
                        </div>
                        <button
                            class="flex-1 min-w-60 h-14 bg-gradient-to-r from-slate-900 to-slate-800 hover:from-amber-500 hover:to-orange-500 hover:text-slate-900 text-white text-lg font-bold rounded-2xl transition-all duration-300 shadow-xl shadow-slate-900/20 hover:shadow-amber-500/30 hover:-translate-y-0.5 flex items-center justify-center gap-2"
                            :disabled="product.qty === 0 || qty > product.qty"
                            :class="(product.qty === 0 || qty > product.qty) ? 'opacity-40 cursor-not-allowed hover:translate-y-0 hover:shadow-none' : ''"
                            @click="addToCart">
                            <svg v-if="added" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            <span v-else class="text-xl">🛒</span>
                            {{ added ? 'Added to Cart!' : 'Add to Cart' }}
                        </button>
                    </div>

                    <!-- Wishlist row -->
                    <div class="mb-8">
                        <button
                            class="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-rose-500 transition"
                            @click="saved = !saved">
                            <svg class="w-5 h-5 transition" :class="saved ? 'fill-rose-500 text-rose-500' : 'text-slate-400'"
                                fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linejoin="round"
                                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            {{ saved ? 'Saved to Wishlist' : 'Save to Wishlist' }}
                        </button>
                    </div>

                    <!-- Meta trust cards -->
                    <div class="border-t border-slate-200 pt-6">
                        <div class="grid grid-cols-3 gap-3 text-center text-sm">
                            <div class="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-sm hover:shadow-md transition">
                                <div class="text-2xl mb-1">🚚</div>
                                <div class="font-semibold text-slate-800">Free Shipping</div>
                                <div class="text-slate-400 text-xs">On orders $50+</div>
                            </div>
                            <div class="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-sm hover:shadow-md transition">
                                <div class="text-2xl mb-1">↩️</div>
                                <div class="font-semibold text-slate-800">Easy Returns</div>
                                <div class="text-slate-400 text-xs">30-day policy</div>
                            </div>
                            <div class="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-sm hover:shadow-md transition">
                                <div class="text-2xl mb-1">✅</div>
                                <div class="font-semibold text-slate-800">Warranty</div>
                                <div class="text-slate-400 text-xs">1-year official</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Tabs -->
            <div class="mt-16 bg-white rounded-3xl shadow-lg shadow-slate-900/5 border border-slate-200/70 overflow-hidden">
                <div class="flex border-b border-slate-200">
                    <button v-for="tab in tabs" :key="tab" @click="activeTab = tab"
                        class="px-6 py-4 text-sm font-bold transition border-b-2 -mb-px"
                        :class="activeTab === tab
                            ? 'text-amber-600 border-amber-500 bg-amber-50/50'
                            : 'text-slate-500 hover:text-slate-800 border-transparent hover:bg-slate-50'">
                        {{ tab }}
                    </button>
                </div>

                <div class="p-8 min-h-40">
                    <template v-if="activeTab === 'Description'">
                        <p class="text-slate-600 leading-relaxed text-lg mb-4">{{ product.description }}</p>
                        <p class="text-slate-500 leading-relaxed">
                            This premium {{ product.name }} is crafted with the highest quality materials and designed to
                            deliver an exceptional experience. Backed by our official warranty and dedicated 24/7
                            support team, it's the perfect choice for tech enthusiasts who demand the best.
                        </p>
                    </template>

                    <template v-else-if="activeTab === 'Specifications'">
                        <ul class="divide-y divide-slate-100 text-sm">
                            <li class="flex justify-between py-3">
                                <span class="text-slate-500">Brand</span>
                                <span class="font-semibold text-slate-800">{{ product.name }}</span>
                            </li>
                            <li class="flex justify-between py-3">
                                <span class="text-slate-500">Price</span>
                                <span class="font-semibold text-slate-800">${{ product.price }}</span>
                            </li>
                            <li class="flex justify-between py-3">
                                <span class="text-slate-500">Quantity in stock</span>
                                <span class="font-semibold text-slate-800">{{ product.qty }} units</span>
                            </li>
                            <li class="flex justify-between py-3">
                                <span class="text-slate-500">Condition</span>
                                <span class="font-semibold text-slate-800">Brand New</span>
                            </li>
                            <li class="flex justify-between py-3">
                                <span class="text-slate-500">Warranty</span>
                                <span class="font-semibold text-slate-800">1 Year</span>
                            </li>
                        </ul>
                    </template>

                    <template v-else>
                        <div class="flex items-center gap-3 mb-6">
                            <span class="text-4xl font-black text-slate-900">4.9</span>
                            <div>
                                <div class="text-amber-500 text-lg tracking-tight">★★★★★</div>
                                <div class="text-slate-400 text-sm">Based on 128 reviews</div>
                            </div>
                        </div>
                        <div class="space-y-4">
                            <div>
                                <p class="text-sm text-slate-700 mb-1 font-medium">Average rating — highly recommended 🙌</p>
                                <p class="text-sm text-slate-500">"Exactly as described. Fast shipping and wonderful quality!"</p>
                            </div>
                            <div>
                                <p class="text-sm text-slate-700 mb-1 font-medium">Great value 💰</p>
                                <p class="text-sm text-slate-500">"Worth every penny. The build quality is outstanding."</p>
                            </div>
                        </div>
                    </template>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import { products } from '../../data/Product';

const route = useRoute();
const productId = parseInt(route.params.id as string);
const product = products.find((pro) => pro.id === productId);

const images = computed(() => {
    if (!product) return [];
    const { img1, img2, img3, img4, img5 } = product.gallery;
    return [img1, img2, img3, img4, img5];
});

const activeImage = ref<string>(product?.gallery.img1 ?? '');
const qty = ref(1);
const added = ref(false);
const saved = ref(false);
const activeTab = ref('Description');
const tabs = ['Description', 'Specifications', 'Reviews'];

const originalPrice = product ? (product.price * 1.25).toFixed(0) : '';

const increase = () => {
    if (product && qty.value < product.qty) qty.value++;
};
const decrease = () => {
    if (qty.value > 1) qty.value--;
};

const addToCart = () => {
    if (!product || product.qty === 0) return;
    added.value = true;
    setTimeout(() => {
        added.value = false;
    }, 2000);
};
</script>

<style lang="scss" scoped>
</style>
