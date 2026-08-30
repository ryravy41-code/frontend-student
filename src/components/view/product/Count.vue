<template>
    <div class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900 flex items-center justify-center px-4 py-10">
        <div class="bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-md overflow-hidden">
            <!-- Header -->
            <div class="bg-gradient-to-r from-slate-900 to-amber-600 text-white px-8 py-6 flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <span class="text-3xl">🔢</span>
                    <div>
                        <h1 class="text-2xl font-bold leading-tight">Counter</h1>
                        <p class="text-sm text-amber-100">Pinia Store</p>
                    </div>
                </div>
                <span class="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold tracking-wide">LIVE</span>
            </div>

            <!-- Body -->
            <div class="p-8 space-y-6">
                <!-- Current value -->
                <div class="rounded-2xl bg-slate-900 p-6 text-center">
                    <p class="text-xs uppercase tracking-widest text-slate-400 mb-2">Current Value</p>
                    <p class="text-6xl font-extrabold text-white tabular-nums">{{ count.count }}</p>
                </div>

                <!-- Double value -->
                <div class="rounded-2xl bg-amber-50 border border-amber-200 p-5 text-center">
                    <p class="text-xs uppercase tracking-widest text-amber-600 mb-2">Double Value</p>
                    <p class="text-4xl font-bold text-amber-600 tabular-nums">{{ count.doubleValue }}</p>
                </div>

                <!-- Progress -->
                <div>
                    <div class="flex justify-between text-xs font-medium text-slate-500 mb-1">
                        <span>Progress</span>
                        <span>{{ count.count }} / 10</span>
                    </div>
                    <div class="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div class="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full transition-all duration-300"
                            :style="{ width: Math.min((count.count / 10) * 100, 100) + '%' }"></div>
                    </div>
                </div>

                <!-- Buttons -->
                <div class="flex gap-4 pt-2">
                    <button @click="count.decrease" :disabled="count.count <= 0"
                        class="flex-1 flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 rounded-xl transition active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-slate-100">
                        <span class="text-lg">➖</span> Sub
                    </button>
                    <button @click="count.increase"
                        class="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 font-bold py-3 rounded-xl transition active:scale-95 shadow-lg shadow-amber-600/30">
                        <span class="text-lg">➕</span> Add
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { userCounter } from '../../../store/count';

const count = userCounter();
</script>

<style lang="scss" scoped>
</style>
