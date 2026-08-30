<template>
    <header class="sticky top-0 z-50 bg-slate-900/90 backdrop-blur border-b border-slate-700/60 shadow-lg">
        <nav class="max-w-6xl mx-auto px-4">
            <div class="flex items-center justify-between h-16">
                <!-- Brand -->
                <router-link to="/" class="flex items-center gap-2 text-white font-bold text-xl tracking-tight">
                    <span
                        class="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 grid place-items-center text-slate-900 text-lg font-black">
                        E
                    </span>
                    <span>ETEC<span class="text-amber-400">Shop</span></span>
                </router-link>

                <!-- Desktop links -->
                <ul class="hidden md:flex items-center gap-1">
                    <li v-for="link in links" :key="link.to">
                        <router-link :to="link.to" class="nav-link">{{ link.label }}</router-link>
                    </li>
                </ul>

                <!-- CTA + hamburger -->
                <div class="flex items-center gap-3">
                    <button
                        class="hidden md:block bg-amber-500 hover:bg-amber-400 text-slate-900 text-sm font-semibold px-4 py-2 rounded-lg transition">
                        🛒 Cart
                    </button>
                    <button @click="open = !open" aria-label="Toggle menu"
                        class="md:hidden w-10 h-10 grid place-items-center rounded-lg text-white hover:bg-slate-800 transition">
                        <svg v-if="!open" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
                        </svg>
                        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Mobile menu -->
            <transition enter-active-class="transition duration-200 ease-out" enter-from-class="-translate-y-2 opacity-0"
                enter-to-class="translate-y-0 opacity-100" leave-active-class="transition duration-150 ease-in"
                leave-from-class="translate-y-0 opacity-100" leave-to-class="-translate-y-2 opacity-0">
                <ul v-if="open" class="md:hidden pb-4 space-y-1">
                    <li v-for="link in links" :key="link.to">
                        <router-link :to="link.to" class="mobile-link" @click="open = false">
                            {{ link.label }}
                        </router-link>
                    </li>
                </ul>
            </transition>
        </nav>
    </header>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const open = ref(false);

const links = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/products', label: 'Products' },
    { to: '/contact', label: 'Contact' },
    { to: '/products-api', label: 'Products API' },
];
</script>

<style scoped>
.nav-link {
    display: block;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    color: #cbd5e1;
    font-size: 0.925rem;
    font-weight: 500;
    transition: all 0.2s ease;
}

.nav-link:hover {
    color: #fff;
    background: rgba(255, 255, 255, 0.08);
}

.nav-link.router-link-exact-active {
    color: #fbbf24;
    background: rgba(251, 191, 36, 0.12);
}

.mobile-link {
    display: block;
    padding: 0.65rem 1rem;
    border-radius: 0.5rem;
    color: #cbd5e1;
    font-weight: 500;
    transition: all 0.2s ease;
}

.mobile-link:hover,
.mobile-link.router-link-exact-active {
    color: #fbbf24;
    background: rgba(251, 191, 36, 0.12);
}
</style>
