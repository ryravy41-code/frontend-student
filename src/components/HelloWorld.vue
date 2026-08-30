<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
const features = [
    { icon: '🚚', title: 'Fast Delivery', text: 'Free shipping on orders over $50.' },
    { icon: '🔒', title: 'Secure Payment', text: '100% safe and encrypted checkout.' },
    { icon: '💬', title: '24/7 Support', text: "We're always here to help you." },
]
</script>

<template>
    <div class="min-h-screen bg-slate-50 text-slate-800">
        <!-- Hero -->
        <section class="bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white">
            <div class="max-w-6xl mx-auto px-4 py-24 text-center">
                <span
                    class="inline-block text-xs font-semibold tracking-widest uppercase text-amber-400 bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full mb-6">
                    Welcome to ETECShop
                </span>
                <h1 class="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                    Discover the Future of <span class="text-amber-400">Gadgets</span>
                </h1>
                <p class="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-8">
                    Premium laptops, smartphones, headphones and more — quality you can trust at prices you'll love.
                </p>
                <div class="flex flex-wrap justify-center gap-4">
                    <router-link to="/products"
                        class="bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold px-8 py-3 rounded-lg shadow-lg shadow-amber-500/30 transition">
                        Shop Now
                    </router-link>
                    <button
                        class="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-3 rounded-lg transition">
                        Learn More
                    </button>
                </div>

                <!-- Counter demo -->
                <button type="button" class="mt-12 counter" @click="count++">
                    Clicked {{ count }} times
                </button>
            </div>
        </section>

        <!-- Features -->
        <section class="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div v-for="(f, i) in features" :key="i"
                class="bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 p-6 text-center border border-slate-100">
                <div class="text-4xl mb-3">{{ f.icon }}</div>
                <h3 class="font-bold text-lg mb-1 text-slate-900">{{ f.title }}</h3>
                <p class="text-slate-500 text-sm">{{ f.text }}</p>
            </div>
        </section>

        <!-- Highlight -->
        <section class="max-w-6xl mx-auto px-4 pb-20">
            <div
                class="rounded-3xl overflow-hidden bg-gradient-to-br from-amber-400 to-orange-600 text-slate-900 grid md:grid-cols-2 items-center">
                <div class="p-10 md:p-14">
                    <h2 class="text-3xl font-bold mb-3">Season Sale is Live 🔥</h2>
                    <p class="text-slate-800/90 mb-6">Up to 40% off on selected gadgets. Limited time only — grab yours before it's gone.</p>
                    <router-link to="/products"
                        class="inline-block bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-3 rounded-lg transition">
                        View Deals
                    </router-link>
                </div>
                <div class="p-10 md:p-14 text-center">
                    <div class="text-7xl mb-2">🎉</div>
                    <div class="text-5xl font-black">-40%</div>
                </div>
            </div>
        </section>
    </div>
</template>

<style lang="scss" scoped>
.counter {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: 0.6rem 1.25rem;
    border-radius: 0.75rem;
    font-weight: 600;
    color: #fbbf24;
    transition: all 0.2s ease;
}
.counter:hover {
    background: rgba(255, 255, 255, 0.2);
}
</style>
