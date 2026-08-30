<template>
    <div>
        <!-- Header -->
        <section class="bg-slate-900 text-white">
            <div class="max-w-6xl mx-auto px-4 py-14 text-center">
                <h1 class="text-4xl md:text-5xl font-bold mb-3">Our Products</h1>
                <p class="text-slate-300">{{ products.length }} premium products available</p>
            </div>
        </section>

        <!-- Filters -->
        <section class="max-w-6xl mx-auto px-4 pt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <input v-model.trim="search" type="text" placeholder="🔍 Search products..."
                class="w-full sm:w-72 border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            <select v-model.number="sort"
                class="border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500">
                <option :value="0">Default</option>
                <option :value="1">Price: Low to High</option>
                <option :value="2">Price: High to Low</option>
            </select>
        </section>

        <!-- Product Grid -->
        <section class="max-w-6xl mx-auto px-4 py-10">
            <div v-if="filteredProducts.length === 0" class="text-center py-20 text-slate-400 text-lg">
                No products found.
            </div>
            <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div v-for="pro in filteredProducts" :key="pro.id"
                    class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300 group flex flex-col">
                    <router-link :to="`/products/${pro.id}`">
                        
                    <div class="overflow-hidden h-52 bg-slate-100">
                       
                        <img :src="pro.gallery.img1" :alt="pro.name"
                            class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                    </div>
                    </router-link>

                    <div class="p-4 flex flex-col flex-grow">
                        <h3 class="font-semibold text-lg">{{ pro.name }}</h3>
                        <p class="text-slate-500 text-sm mt-1 line-clamp-2 flex-grow">{{ pro.description }}</p>
                        <div class="flex items-center justify-between mt-4">
                            <span class="text-amber-600 font-bold text-xl">${{ pro.price }}</span>
                            <span class="text-xs font-medium px-2.5 py-1 rounded-full"
                                :class="pro.qty > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'">
                                {{ pro.qty > 0 ? `In Stock (${pro.qty})` : 'Out of Stock' }}
                           
                            </span>
                        </div>
                        <button
                            class="mt-4 w-full bg-slate-900 hover:bg-amber-500 hover:text-slate-900 text-white font-semibold py-2.5 rounded-lg transition">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { products } from '../../data/Product';

const search = ref('');
const sort = ref(0);

const filteredProducts = computed(() => {
    let result = products.filter((pro) =>
        pro.name.toLowerCase().includes(search.value.toLowerCase())
    );
    if (sort.value === 1) result = [...result].sort((a, b) => a.price - b.price);
    if (sort.value === 2) result = [...result].sort((a, b) => b.price - a.price);
    return result;
});
</script>

<style lang="scss" scoped>

</style>
